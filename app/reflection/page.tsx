export default function ReflectionPage() {
  return (
    <main className="grid two">
      <article className="card">
        <h2>Reflection</h2>
        <p>
          This project connected browser behavior, server checks, and secure defaults.
          The strongest lesson was that no single control is enough: token validation,
          secure cookie attributes, and safe output handling must work together.
        </p>
      </article>
      <article className="card">
        <h2>Submission Checklist</h2>
        <p>
          Before sharing the Vercel URL, run all three demos, capture the Evidence page,
          and include one short paragraph on what changed in your understanding of CSRF
          and XSS risks.
        </p>
      </article>
    </main>
  );
}
