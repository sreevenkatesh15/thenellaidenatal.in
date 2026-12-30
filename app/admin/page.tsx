"use client";

import { useState } from "react";
import AdminDashboard from "@/components/AdminDashboard";
import AdminLogin from "@/components/AdminLogin";

export default function AdminPage() {
  const [isAdmin, setIsAdmin] = useState(false);

  return isAdmin ? <AdminDashboard /> : <AdminLogin onLogin={setIsAdmin} />;
}
