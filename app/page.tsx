import Link from "next/link";

const tracks = [
  {
    href: "/csrf",
    title: "CSRF Simulation",
    text: "Understand why cross-site requests can carry session cookies and how token checks block forged actions."
  },
  {
    href: "/xss",
    title: "XSS Safety Demo",
    text: "Compare unsafe HTML interpretation with safe output encoding to prevent script injection risks."
  },
  {
    href: "/cookies",
    title: "Cookie Attribute Lab",
    text: "Build secure Set-Cookie strings and test SameSite behavior across request contexts."
  },
  {
    href: "/evidence",
    title: "Evidence Recorder",
    text: "Review timestamped runs saved from each demo and use this page for screenshots."
  }
];

export default function HomePage() {
  return (
    <main className="grid" style={{ gap: 16 }}>
      <section className="hero">
        <h1>One focused project for security knowledge evidence.</h1>
        <p>
          This standalone app is intended for security assignment review, with safe demos
          for CSRF, XSS, and cookie controls plus an evidence page.
        </p>
      </section>
      <section className="grid two">
        {tracks.map((track) => (
          <article className="card" key={track.href}>
            <h2>{track.title}</h2>
            <p>{track.text}</p>
            <p className="note" style={{ marginBottom: 0 }}>
              Open: <Link href={track.href}>{track.href}</Link>
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}
