import Link from "next/link";
import { notFound } from "next/navigation";
import { ravensRevenge } from "../ravens-revenge";

export default async function BookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug !== ravensRevenge.slug) notFound();
  const book = ravensRevenge;

  return (
    <main className="detail-page">
      <header className="nav-wrap nav-dark">
        <Link className="wordmark" href="/"><span>GOSS</span> CLARK</Link>
        <nav aria-label="Main navigation">
          <Link href="/#books">Books</Link>
          <Link href="/about">About</Link>
          <Link href="/journal">Journal</Link>
        </nav>
      </header>
      <section className="detail-hero book-detail-coverless">
        <div className="detail-intro">
          <p className="section-label">{book.subtitle}</p>
          <h1>{book.title}</h1>
          <p className="availability">
            Coming <time dateTime={book.publicationDateISO}>{book.publicationDate}</time>
          </p>
        </div>
      </section>
      <section className="synopsis book-synopsis">
        <div>
          <p className="section-label">FULL SYNOPSIS</p>
          <h2>A story of consequence</h2>
        </div>
        <div>{book.synopsis.map((paragraph, i) => <p key={i}>{paragraph}</p>)}</div>
      </section>
      <div className="back-row">
        <Link className="text-link" href="/#books">← Back to books</Link>
      </div>
      <footer>
        <Link className="wordmark footer-mark" href="/"><span>GOSS</span> CLARK</Link>
        <p>Mystery & crime fiction from the Pacific Northwest.</p>
      </footer>
    </main>
  );
}
