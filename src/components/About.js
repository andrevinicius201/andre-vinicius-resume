export default function About() {
  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pt-32 pb-16 md:pt-40 md:pb-20">
      <div className="grid items-start gap-10 md:grid-cols-[1fr_auto] md:gap-16">
        <div>
          <h1 className="text-5xl font-extrabold leading-[0.95] tracking-tight md:text-7xl">
            André Vinícius
          </h1>
          <p className="mt-4 text-xl font-medium text-accent md:text-2xl">Back-end software engineer</p>

          <div className="mt-8 space-y-4">
            <p className="prose-bio">
              I work at <strong>Grupo Carrefour Brasil</strong> as a back-end engineer with{" "}
              <strong>Node.js</strong> and <strong>Python (FastAPI)</strong>, designing, building and testing
              the systems behind loyalty programs and discount coupon issuing.
            </p>
            <p className="prose-bio">
              With a strong background in <strong>AWS</strong> and <strong>GCP</strong>, I build cloud
              applications for the web. My focus areas are cloud, microservices and serverless, always applying
              industry-standard integration patterns. Outside of work, I look for new things to explore and
              ways to automate daily tasks.
            </p>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="https://www.linkedin.com/in/andvini/"
              target="_blank"
              rel="noreferrer"
              className="rounded-md bg-accent px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-accent-dark"
            >
              View LinkedIn profile
            </a>
            <a
              href="mailto:andre.vinicius1899@gmail.com?subject=I came from your website"
              className="rounded-md border border-ink/25 px-5 py-3 text-base font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              Send an email
            </a>
          </div>
        </div>

        <img
          src="img/profile.jpg"
          alt="Portrait of André Vinícius"
          className="order-first h-28 w-28 rounded-md object-cover md:order-none md:h-72 md:w-60"
        />
      </div>
    </section>
  );
}
