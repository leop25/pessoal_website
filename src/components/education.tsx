import ScrollReveal from "@/components/scroll-reveal";

const education = [
  {
    degree: "MBA — Business Administration",
    school: "USP / Esalq",
    period: "Apr 2024 – Feb 2026",
  },
  {
    degree: "Bachelor's in Information Systems",
    school: "ESPM",
    period: "Feb 2020 – Dec 2022",
  },
];

const training = ["Reforge", "PM3", "Tera"];

const certifications = [
  "Vice-Champion — Hackatrouble Hackathon",
  "Claude Code in Action (Anthropic)",
  "AI Fluency: Framework & Foundations",
  "Digital Product Leadership",
  "Growth Series",
];

export default function Education() {
  return (
    <ScrollReveal>
      <section className="py-20 border-t border-border">
        <p className="text-base font-mono text-muted mb-8">
          // education & certs
        </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
        <div>
          <h3 className="text-sm font-mono uppercase tracking-wider text-muted mb-4">
            Education
          </h3>
          <div className="space-y-5">
            {education.map((edu) => (
              <div key={edu.degree}>
                <p className="text-base font-semibold text-foreground">
                  {edu.degree}
                </p>
                <p className="text-sm text-muted">{edu.school}</p>
                <p className="text-sm text-muted">{edu.period}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">
            Additional training:{" "}
            <span className="text-muted-bright font-mono">
              {training.join(" · ")}
            </span>
          </p>
        </div>

        <div>
          <h3 className="text-sm font-mono uppercase tracking-wider text-muted mb-4">
            Recognition & Certifications
          </h3>
          <ul className="space-y-3">
            {certifications.map((cert) => (
              <li key={cert} className="text-base text-muted-bright flex gap-2">
                <span className="text-accent mt-0.5 shrink-0 select-none">
                  ✓
                </span>
                <span>{cert}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
    </ScrollReveal>
  );
}
