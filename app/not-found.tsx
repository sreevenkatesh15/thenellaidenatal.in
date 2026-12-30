import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container text-center py-5" style={{ marginTop: "56px" }}>
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for doesn&apos;t exist.</p>
      <Link href="/" className="btn btn-primary">
        Go Home
      </Link>
    </div>
  );
}
