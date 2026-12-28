import { useState } from "react";
import { skillsData } from "../data/skills";

const NAMES = {
  "api_gateway": "API Gateway", "aws": "AWS", "gcp": "Google Cloud", "pubsub": "Pub/Sub", "sqs": "Amazon SQS",
  "kubernets": "Kubernetes", "tailwind-css": "Tailwind CSS", "fastapi": "FastAPI", "nest": "NestJS",
  "jwt": "JWT", "oauth": "OAuth", "css": "CSS", "html": "HTML", "cloudformation": "CloudFormation",
  "cloudwatch": "CloudWatch", "javascript": "JavaScript", "typescript": "TypeScript", "node": "Node.js",
};

const techName = (file) => {
  const base = file.replace(/\.[a-z]+$/i, "");
  return NAMES[base] || base.charAt(0).toUpperCase() + base.slice(1);
};

export default function Skills() {
  const [active, setActive] = useState(0);
  const current = skillsData[active];

  return (
    <section id="skills" className="border-y border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <h2 className="section-title">Skills</h2>
        <p className="mt-3 max-w-xl text-lg text-muted">Pick an area to see what I use in it.</p>

        <div className="mt-10 grid gap-8 md:grid-cols-[20rem_1fr] md:gap-14">
          <div role="tablist" aria-orientation="vertical" className="flex flex-col border-l border-line">
            {skillsData.map((skill, i) => {
              const selected = i === active;
              return (
                <button
                  key={skill.category}
                  role="tab"
                  id={`skill-tab-${i}`}
                  aria-selected={selected}
                  aria-controls="skill-panel"
                  onClick={() => setActive(i)}
                  className={`-ml-px border-l-2 py-2.5 pl-4 pr-2 text-left text-[0.95rem] leading-snug transition-colors ${
                    selected ? "border-accent font-bold text-accent" : "border-transparent font-medium text-muted hover:text-ink"
                  }`}
                >
                  {skill.category}
                </button>
              );
            })}
          </div>

          <div id="skill-panel" role="tabpanel" aria-labelledby={`skill-tab-${active}`}>
            <h3 className="text-2xl font-bold tracking-tight">{current.category}</h3>
            <p className="mt-4 max-w-[65ch] font-serif text-[1.05rem] leading-[1.75] text-muted">{current.skillList}</p>

            <ul className="mt-8 flex flex-wrap gap-3">
              {current.techImages.map((file) => (
                <li key={file} className="flex w-24 flex-col items-center gap-2 rounded-md border border-line bg-paper px-2 py-3">
                  <img src={`img/technologies/${file}`} alt="" className="h-10 w-10 object-contain" />
                  <span className="text-center text-xs font-medium leading-tight">{techName(file)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
