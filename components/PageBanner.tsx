import Link from "next/link";

function PageBanner({ title, crumb }: { title: string; crumb: string }) {
  return (
    <section className="page-banner text-center text-light">
      <div className="container">
        <h1>{title}</h1>
        <hr className="border-light my-3" />
        <p className="mb-0">
          <Link href="/" className="text-light">Home</Link> / {crumb}
        </p>
      </div>
    </section>
  );
}

export default PageBanner;
