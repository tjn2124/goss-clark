import Link from "next/link";

import { ravensRevenge } from "./books/ravens-revenge";

export default function Home() {
  return (
    <main>
      <header className="nav-wrap">
        <Link className="wordmark" href="/" aria-label="Goss Clark home">
          <span>GOSS</span> CLARK
        </Link>
        <nav aria-label="Main navigation">
          <a href="#books">Books</a>
          <Link href="/about">About</Link>
          <Link href="/journal">Journal</Link>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">Mysteries from west of the Rockies</p>
          <h1>Where the natural world<br />meets the human heart</h1>
          <p className="hero-copy">
            Goss Clark writes crime fiction shaped by the waters, forests,
            cities, and enduring conflicts of the Pacific Northwest.
          </p>
          <a className="text-link light" href="#books">Explore the books <span>→</span></a>
        </div>
        <div className="hero-location">THE SALISH SEA · PACIFIC NORTHWEST</div>
      </section>

      <section className="manifesto">
        <p className="section-label">THE WORK</p>
        <blockquote>
          “Mystery reveals what people will <em>protect</em>,<br />
          what they will <em>exploit</em>, and what they fear losing.”
        </blockquote>
        <p>
          Stories of justice, conscience, and the contested ground between
          reverence and dominion.
        </p>
      </section>

      <section className="books-section" id="books">
        <div className="section-heading">
          <div>
            <p className="section-label">BOOKS</p>
            <h2>Stories from the edge</h2>
          </div>
          <p>Mysteries rooted in place, science, and moral consequence.</p>
        </div>

        <article className="featured-book">
          <div className="featured-book-title">
            <p className="section-label">{ravensRevenge.subtitle}</p>
            <h3>{ravensRevenge.title}</h3>
            <p className="featured-book-date">
              <span>Coming</span>{" "}
              <time dateTime={ravensRevenge.publicationDateISO}>{ravensRevenge.publicationDate}</time>
            </p>
          </div>
          <div className="featured-book-copy">
            <p>{ravensRevenge.synopsis[0]}</p>
            <Link className="text-link" href={`/books/${ravensRevenge.slug}`}>
              Read the full synopsis <span>→</span>
            </Link>
          </div>
        </article>
      </section>

      <section className="author-teaser">
        <div className="author-portrait-wrap">
          <img className="author-portrait" src="/images/goss-clark-portrait.jpg" alt="Goss Clark standing outdoors beside a pine tree" />
        </div>
        <div className="author-copy">
          <p className="section-label">ABOUT THE AUTHOR</p>
          <h2>A scientist’s eye.<br />A storyteller’s conscience.</h2>
          <p>
            After a second career as a professor and scientist at a Northwest
            medical school, Goss Clark brings decades of biomedical expertise
            to mysteries concerned with the choices that define us.
          </p>
          <Link className="text-link light" href="/about">Meet Goss <span>→</span></Link>
        </div>
      </section>


      <footer>
        <Link className="wordmark footer-mark" href="/"><span>GOSS</span> CLARK</Link>
        <p>Mystery & crime fiction from the Pacific Northwest.</p>
        <div><a href="#books">Books</a><Link href="/about">About</Link><Link href="/journal">Journal</Link></div>
        <small>© {new Date().getFullYear()} Goss Clark. All rights reserved.</small>
      </footer>
    </main>
  );
}
