import activeCertifications from "../data/certifications.js";

export default function Certifications() {
  return (
    <section id="certifications" className="mx-auto max-w-6xl px-5 py-16 md:py-20">
      <h2 className="section-title">Certifications</h2>
      <p className="mt-3 max-w-xl text-lg text-muted">
        Active cloud certifications. Each badge links to its validation page on Credly.
      </p>

      <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {activeCertifications.map((c) => (
          <li key={c.id}>
            <a
              href={c.validationURL}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full flex-col items-start gap-4 rounded-md border border-line bg-white p-5 transition-colors hover:border-accent"
            >
              <img src={c.imgPath} alt="" className="h-24 w-24 object-contain" loading="lazy" />
              <span className="font-semibold leading-snug">{c.description}</span>
              <span className="mt-auto text-sm font-medium text-accent group-hover:underline">Validate on Credly</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
