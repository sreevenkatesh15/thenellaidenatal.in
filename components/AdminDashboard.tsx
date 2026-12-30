"use client";

import { useEffect, useState } from "react";
import { Table } from "react-bootstrap";
import { collection, onSnapshot, Timestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

type Booking = {
  id: string;
  name?: string;
  phone?: string;
  service?: string;
  date?: unknown;
  time?: string;
  message?: string;
  token?: string;
};

const AdminDashboard = () => {
  const [activeSidebar, setActiveSidebar] = useState("Dashboard");
  const [activeTab, setActiveTab] = useState("Today");
  const [bookings, setBookings] = useState<Booking[]>([]);

  const tabs = ["Yesterday", "Today", "Tomorrow"];

  // Fetch bookings in real-time
  useEffect(() => {
    const bookingsRef = collection(db, "onlinebookings");
    const unsubscribe = onSnapshot(bookingsRef, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Booking[];
      data.sort((a, b) => {
        const dateA = a.date instanceof Timestamp ? a.date.toDate() : new Date(a.date as string);
        const dateB = b.date instanceof Timestamp ? b.date.toDate() : new Date(b.date as string);
        return dateA.getTime() - dateB.getTime();
      });
      setBookings(data);
    });
    return () => unsubscribe();
  }, []);

  const filteredBookings = filterBookingsByTab(bookings, activeTab);
  const bookingsByMonth = groupByMonth(filteredBookings);

  return (
    <div className="site-wrap">
      <nav className="site-nav">
        <div className="name">NDC - The Dental Care</div>
        <ul>
          {["Dashboard", "Appointments", "Contacts"].map((item) => (
            <li
              key={item}
              className={activeSidebar === item ? "active" : ""}
              onClick={() => setActiveSidebar(item)}
            >
              <a href="#0">{item}</a>
            </li>
          ))}
        </ul>
      </nav>

      <main>
        <header>
          <h1 className="title">{activeSidebar}</h1>

          {activeSidebar === "Appointments" && (
            <nav className="nav-tabs">
              {tabs.map((tab) => (
                <a
                  key={tab}
                  href="#0"
                  className={activeTab === tab ? "active" : ""}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </a>
              ))}
            </nav>
          )}
        </header>

        <div className="content-columns">
          {activeSidebar === "Appointments" && (
            <div className="col">
              {Object.keys(bookingsByMonth).length === 0 && (
                <p className="text-center">No bookings</p>
              )}
              {Object.keys(bookingsByMonth).map((month) => (
                <div key={month}>
                  <h4 className="mt-4">{month}</h4>
                  <Table striped bordered hover responsive>
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Service</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Message</th>
                        <th>Token</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookingsByMonth[month].map((b, i) => (
                        <tr key={b.id}>
                          <td>{i + 1}</td>
                          <td>{b.name}</td>
                          <td>{b.phone}</td>
                          <td>{b.service}</td>
                          <td>{formatBookingDate(b.date)}</td>
                          <td>{b.time}</td>
                          <td>{b.message}</td>
                          <td>{b.token}</td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              ))}
            </div>
          )}

          {activeSidebar === "Dashboard" && (
            <div className="col">
              <div className="item">Here you can show quotes, weather, stats...</div>
            </div>
          )}

          {activeSidebar === "Contacts" && (
            <div className="col">
              <div className="item">Contacts from Firebase collection...</div>
            </div>
          )}
        </div>
      </main>

      <footer className="dashboard-footer">
        Developed by Sree Venkatesh &nbsp;
        <a
          href="https://sreevenkatesh.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
        >
          @sreevenkatesh.vercel.app
        </a>
      </footer>
    </div>
  );
};

// Filter bookings by tab: Yesterday, Today, Tomorrow
const filterBookingsByTab = (bookings: Booking[], tab: string) => {
  const today = new Date();
  const todayStr = today.toLocaleDateString("en-CA");

  return bookings.filter((b) => {
    const bookingDate =
      b.date instanceof Timestamp ? b.date.toDate() : new Date(b.date as string);
    const bookingStr = bookingDate.toLocaleDateString("en-CA");

    if (tab === "Yesterday") {
      const yesterday = new Date();
      yesterday.setDate(today.getDate() - 1);
      return bookingStr === yesterday.toLocaleDateString("en-CA");
    }
    if (tab === "Today") return bookingStr === todayStr;
    if (tab === "Tomorrow") {
      const tomorrow = new Date();
      tomorrow.setDate(today.getDate() + 1);
      return bookingStr === tomorrow.toLocaleDateString("en-CA");
    }

    return false;
  });
};

// Group bookings by month-year
const groupByMonth = (bookings: Booking[]) => {
  const months: Record<string, Booking[]> = {};
  bookings.forEach((b) => {
    const bookingDate =
      b.date instanceof Timestamp ? b.date.toDate() : new Date(b.date as string);
    const monthKey = bookingDate.toLocaleString("en-US", {
      month: "long",
      year: "numeric",
    });
    if (!months[monthKey]) months[monthKey] = [];
    months[monthKey].push(b);
  });
  return months;
};

// Format booking date for table
const formatBookingDate = (date: unknown) => {
  if (date instanceof Timestamp) return date.toDate().toLocaleDateString();
  return new Date(date as string).toLocaleDateString();
};

export default AdminDashboard;
