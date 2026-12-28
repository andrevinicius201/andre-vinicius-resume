import activeCertifications from "../data/certifications.js";

export default function Certifications() {
  return (
    <section id="certifications" className="mx-auto max-w-6xl px-5 py-16 md:py-20">
      <h2 className="section-title">Certifications</h2>
      <p className="mt-3 max-w-xl text-lg text-muted">
        Active cloud and AI certifications. Each one links to its validation page when available.
      </p>

      <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {activeCertifications.map((c) => {
          const body = (
            <>
              {c.imgPath ? (
                <img src={c.imgPath} alt="" className="h-24 w-24 object-contain" loading="lazy" />
              ) : (
                <span aria-hidden="true" className="flex h-24 w-24 items-center justify-center rounded-md bg-paper text-2xl font-extrabold text-accent">
                  {c.description.startsWith("Claude") ? "CC" : c.description.startsWith("AWS Partner") ? "FDE" : "AWS"}
                </span>
              )}
              <span className="font-semibold leading-snug">{c.description}</span>
              {c.issued && <span className="text-sm text-muted">Issued {c.issued}</span>}
              {c.verificationCode && <span className="break-all text-xs text-muted">Code: {c.verificationCode}</span>}
              {c.validationURL && (
                <span className="mt-auto text-sm font-medium text-accent group-hover:underline">
                  {c.imgPath ? "Validate on Credly" : "Validate"}
                </span>
              )}
            </>
          );
          const cls = "group flex h-full flex-col items-start gap-4 rounded-md border border-line bg-white p-5 transition-colors";
          return (
            <li key={c.id}>
              {c.validationURL ? (
                <a href={c.validationURL} target="_blank" rel="noreferrer" className={`${cls} hover:border-accent`}>{body}</a>
              ) : (
                <div className={cls}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
