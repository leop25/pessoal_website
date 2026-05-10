import Image from "next/image";
import ScrollReveal from "@/components/scroll-reveal";

const experiences = [
  {
    company: "Mercado Libre",
    logo: "/logo-meli.svg",
    role: "Senior Product Manager, AI & Post-Purchase",
    period: "Mar 2025 – Present",
    highlights: [
      "Doubled CSAT and surpassed all prior automation benchmarks for an LLM-based conversational assistant handling 5M+ customer interactions/month.",
      "Drove AI resolution rates above every prior rule-based benchmark, reducing human escalation volume and cost-per-resolution.",
      "Co-implemented an LLM-as-a-judge pipeline from scratch — cut quality analysis time by 75%, enabled automated regression detection and safe production deployments.",
      "Coded and shipped multi-step agentic workflows using Claude Code, compressing PoC cycles from weeks to days.",
      "Defined responsible AI governance framework — failure-mode taxonomies, escalation thresholds, audit processes — adopted across ML, legal, and business stakeholders.",
    ],
  },
  {
    company: "iFood",
    logo: "/logo-ifood.svg",
    role: "Product Manager, AI & Onboarding",
    period: "Apr 2023 – Mar 2025",
    highlights: [
      "Researched tech trends, competitive landscape, and user feedback to identify new product and technology opportunities for next-gen intelligent assistants.",
      "Collaborated closely with engineering and design teams to define roadmaps and product strategies aligned with market and user needs.",
      "Negotiated trade-offs balancing timelines and usability, optimizing user experience and product differentiation.",
      "Developed growth strategies to drive habitual product usage, using data and insights to position AI solutions competitively.",
      "Coordinated feature launches with marketing, corporate communications, and developer relations teams to ensure successful rollouts.",
    ],
  },
  {
    company: "iFood (MovilePay)",
    logo: "/logo-ifood.svg",
    role: "Product Manager, Credit Journey",
    period: "Jan 2023 – Apr 2023",
    highlights: [
      "Led discovery, planning, and delivery of new features for restaurant credit offerings, using data and customer feedback to significantly increase credit adoption by partner restaurants.",
      "Overhauled the credit underwriting engine to support 10x more evaluations, scaling to a R$1 billion credit portfolio with reliability, security, and efficiency.",
      "Aligned stakeholders across development, design, sales, and support on feature expectations and results, improving solution implementation through effective communication.",
      "Managed the product roadmap, prioritizing deliveries by value and impact, directly influencing growth in customer satisfaction with financial products.",
      "Studied market and competition to identify innovation and differentiation opportunities, enabling introduction of new competitive solutions.",
      "Presented results and plans company-wide, fostering a shared vision of goals and progress that increased transparency and internal engagement.",
    ],
  },
  {
    company: "Revelo",
    logo: "/logo-revelo.svg",
    role: "Product Manager",
    period: "Apr 2022 – Sep 2022",
    highlights: [
      "Led the modernization of internal talent selection and management processes, restructuring the international recruitment platform that was the company's operational backbone.",
      "Developed a new information management platform that enabled the implementation of strategic features previously impossible to deliver.",
      "Conducted full discovery and delivery cycles, ensuring solutions aligned with real market and internal user needs.",
      "Created and managed product roadmaps, defining strategic direction and ensuring alignment across squads, business, and stakeholders.",
      "Managed backlog and prioritization with a focus on customer value and business impact.",
      "Presented results and plans to the entire company in English, promoting transparency and organizational alignment.",
    ],
  },
  {
    company: "Sinch (formerly Wavy Global)",
    logo: "/logo-sinch.svg",
    role: "Product Analyst Jr.",
    period: "Jan 2019 – Apr 2022",
    highlights: [
      "Led messaging solutions squad serving 500K+ users/month; shipped reusable template library cutting partner integration time by 50%.",
      "Product Owner for healthcare communication workflows; prototyped AI content-curation features adopted in subsequent product iterations.",
    ],
  },
];

export default function Experience() {
  return (
    <ScrollReveal>
      <section className="py-20 border-t border-border">
        <p className="text-base font-mono text-accent mb-10">
          // experience.log
        </p>

        <div className="relative pl-10">
          <div className="timeline-line" />

          <div className="space-y-16">
            {experiences.map((exp) => (
              <div key={exp.company + exp.role} className="relative">

                <div className="flex items-center gap-3 mb-2">
                  <Image
                    src={exp.logo}
                    alt={exp.company}
                    width={28}
                    height={28}
                    className="shrink-0"
                  />
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 w-full">
                    <h3 className="text-xl font-semibold text-foreground">
                      {exp.company}
                    </h3>
                    <span className="text-sm font-mono text-muted whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>
                </div>

                <p className="text-base text-accent font-medium mb-4 ml-[40px]">
                  {exp.role}
                </p>

                <ul className="space-y-2.5 ml-[40px]">
                  {exp.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="text-base text-muted-bright leading-relaxed flex gap-2.5"
                    >
                      <span className="text-accent mt-1 shrink-0 select-none">
                        &gt;
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
