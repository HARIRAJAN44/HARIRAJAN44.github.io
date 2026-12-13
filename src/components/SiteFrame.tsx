import Link from "next/link";

export function Header() {
  return <><a className="skip" href="#main">Skip to content</a>
    <header className="site-header" id="top"><div className="wrap nav-row">
      <Link href="/" className="wordmark" aria-label="Hari Rajan N, home"><span className="monogram" aria-hidden="true">hr.</span>Hari Rajan N</Link>
      <nav aria-label="Main navigation"><Link href="/#about">About</Link><Link href="/projects/">Projects</Link><Link href="/academics/">Academics</Link><Link href="/#contact">Contact</Link></nav>
      <a className="nav-resume" href={process.env.NEXT_PUBLIC_RESUME_URL} target="_blank" rel="noreferrer">Resume ↗</a>
    </div></header></>;
}

export function Footer() {
  return <footer className="wrap foot"><Link href="/">Hari Rajan N</Link><a href="#top">Back to top ↑</a></footer>;
}
