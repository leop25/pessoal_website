import ScrollReveal from "@/components/scroll-reveal";

const skillGroups = [
  {
    label: "AI / LLM Developer Tools",
    items: [
      "Claude Code",
      "LLM-as-a-Judge",
      "Agentic Workflows",
      "Prompt Engineering",
      "RAG",
    ],
  },
  {
    label: "Responsible AI",
    items: [
      "Governance frameworks",
      "Failure-mode taxonomies",
      "Safety trade-offs",
    ],
  },
  {
    label: "Technical",
    items: [
      "CLI tooling",
      "Agentic pipeline design",
      "Model evaluation & selection",
      "API integration",
    ],
  },
  {
    label: "Product",
    items: [
      "Roadmapping",
      "OKRs",
      "A/B Testing",
      "Funnel Analysis",
      "GTM",
      "Stakeholder Alignment",
    ],
  },
  {
    label: "Languages",
    items: [
      "Portuguese (Native)",
      "English (Bilingual)",
      "Spanish (Professional)",
    ],
  },
];

export default function Skills() {
  return (
    <ScrollReveal>
      <section className="py-20 border-t border-border">
        <p className="text-base font-mono text-muted mb-8">
          // skills --list
        </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <h3 className="text-sm font-mono uppercase tracking-wider text-muted mb-3">
              {group.label}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="inline-block text-sm font-mono px-2.5 py-1 rounded-md bg-bg-card text-muted-bright border border-border hover:border-accent hover:text-accent transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
    </ScrollReveal>
  );
}
