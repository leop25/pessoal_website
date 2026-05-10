import ScrollReveal from "@/components/scroll-reveal";

export default function Summary() {
  return (
    <ScrollReveal>
      <section className="py-20 border-t border-border">
        <div className="max-w-2xl">
          <p className="text-base font-mono text-accent mb-4">
            // about.md
          </p>
          <blockquote className="text-xl leading-relaxed text-muted-bright border-l-2 border-accent pl-5">
          Product Manager who codes. Uses Claude Code daily to prototype, build
          agentic pipelines, and evaluate LLM outputs — not to delegate to
          engineers, but to move faster and speak the same language. At Mercado
          Libre, co-implemented LLM-as-a-judge evaluation infrastructure from
          scratch and shipped multi-step agentic workflows hands-on, while owning
          the roadmap for a conversational AI product at{" "}
          <span className="number-highlight">5M+</span> interactions/month.
          Equally comfortable in a <em className="text-foreground not-italic">technical design review</em> and an{" "}
          <em className="text-foreground not-italic">executive strategy session</em> — and brings the same depth to both.
        </blockquote>
      </div>
    </section>
    </ScrollReveal>
  );
}
