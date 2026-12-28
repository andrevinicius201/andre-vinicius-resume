import experienceData from "../data/experiences.js";

const MONTHS = ["january","february","march","april","may","june","july","august","september","october","november","december"];

function parseDate(text) {
  const [m, y] = text.toLowerCase().split(" ");
  const month = MONTHS.indexOf(m);
  if (month < 0 || !y) return null; // e.g. "Currently working here"
  return new Date(Number(y), month, 1);
}

function duration(start, end) {
  const months = (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth() + 1;
  const y = Math.floor(months / 12), mo = months % 12;
  return [y && `${y} yr${y > 1 ? "s" : ""}`, mo && `${mo} mo`].filter(Boolean).join(" ");
}

function splitTitle(title) {
  const i = title.indexOf(" - ");
  return i < 0 ? [title, ""] : [title.slice(0, i), title.slice(i + 3)];
}

const NOW = new Date();

const entries = experienceData
  .map((e, index) => {
    const start = parseDate(e.startDate);
    const parsedEnd = parseDate(e.endDate);
    const ongoing = !parsedEnd;
    const [org, role] = splitTitle(e.title);
    return { ...e, index, start, end: parsedEnd || NOW, ongoing, org, role };
  });

const spans = [...entries].sort((a, b) => a.start - b.start);
const T0 = new Date(spans[0].start.getFullYear(), 0, 1).getTime();
const T1 = new Date(NOW.getFullYear() + 1, 0, 1).getTime();
const pct = (d) => ((d.getTime() - T0) / (T1 - T0)) * 100;

const firstYear = new Date(T0).getFullYear();
const lastYear = new Date(T1).getFullYear();
const ticks = [];
for (let y = firstYear; y <= lastYear; y += 2) ticks.push(y);

function Trace() {
  return (
    <div className="rounded-lg border border-line bg-white p-4 md:p-6">
      <div className="relative">
        {/* year grid */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 right-0 md:left-[16rem]">
          {ticks.map((y) => (
            <div key={y} className="absolute inset-y-0 border-l border-line" style={{ left: `${pct(new Date(y, 0, 1))}%` }}>
              <span className="absolute -top-0.5 left-1 -translate-y-full text-xs text-muted">{y}</span>
            </div>
          ))}
          <div className="absolute inset-y-0 border-l-2 border-dashed border-now" style={{ left: `${pct(NOW)}%` }} />
        </div>

        <ol className="relative mt-6 space-y-1.5">
          {spans.map((s, i) => {
            const left = pct(s.start);
            const width = Math.max(pct(s.end) - left, 0.8);
            return (
              <li key={s.index} className="md:flex md:items-center">
                <a
                  href={`#exp-${s.index}`}
                  className="group block py-1 md:flex md:w-full md:items-center md:py-0"
                  aria-label={`${s.org}, ${s.startDate} to ${s.endDate}`}
                >
                  <span className="block truncate pr-4 text-sm font-semibold group-hover:text-accent md:w-64 md:shrink-0">
                    {s.org.replace("Pontifícia Universidade Católica de Minas Gerais", "PUC Minas")
                      .replace("Universidade Presbiteriana Mackenzie", "Mackenzie")
                      .replace("ETEC Professor Adhemar Batista Heméritas", "ETEC Adhemar Batista")}
                  </span>
                  <span className="relative block h-7 flex-1">
                    <span
                      className={`span-bar absolute top-0.5 flex h-6 items-center rounded-sm ${s.kind === "work" ? "bg-accent" : "span-study bg-[#8793A8]"} ${s.ongoing ? "rounded-r-none" : ""}`}
                      style={{ left: `${left}%`, width: `${width}%`, "--i": i }}
                    />
                    <span
                      className="absolute top-0.5 flex h-6 items-center whitespace-nowrap text-xs text-muted"
                      style={left > 60 ? { right: `${100 - left + 0.8}%` } : { left: `${left + width + 0.8}%` }}
                    >
                      {duration(s.start, s.end)}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-4 text-xs text-muted">
        <span className="flex items-center gap-2"><span className="h-3 w-5 rounded-sm bg-accent" />Work</span>
        <span className="flex items-center gap-2"><span className="span-study h-3 w-5 rounded-sm bg-[#8793A8]" />Studies</span>
        <span className="flex items-center gap-2"><span className="h-3 w-0 border-l-2 border-dashed border-now" />Today</span>
      </div>
    </div>
  );
}

export default function WorkingHistory() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-16 md:py-20">
      <h2 className="section-title">Work and study experience</h2>
      <p className="mt-3 max-w-xl text-lg text-muted">
        Twelve years, from IT high school to cloud engineering, laid out as a trace: each bar is one role or course.
      </p>

      <div className="mt-10">
        <Trace />
      </div>

      <ol className="mt-12 divide-y divide-line border-y border-line">
        {[...entries].sort((a, b) => b.start - a.start).map((e) => (
          <li key={e.index} id={`exp-${e.index}`} className="grid gap-4 py-8 md:grid-cols-[14rem_1fr] md:gap-10">
            <div>
              <p className="font-semibold">{e.startDate}</p>
              <p className={`text-sm ${e.ongoing ? "font-medium text-now" : "text-muted"}`}>
                {e.ongoing ? "Present" : e.endDate}
              </p>
            </div>
            <div className="flex gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-md border border-line bg-white p-1.5">
                <img src={e.imgPath} alt="" className="max-h-full max-w-full object-contain" />
              </div>
              <div>
                <h3 className="text-xl font-bold leading-snug tracking-tight">{e.org}</h3>
                {e.role && <p className="font-medium text-accent">{e.role}</p>}
                <p className="mt-3 max-w-[65ch] font-serif text-base leading-relaxed text-muted">{e.description}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
