import NavigationBar from "@/components/NavigationBar";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <NavigationBar />
      <main style={{ minHeight: "80vh" }}>{children}</main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
