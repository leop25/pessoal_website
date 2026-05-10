import ScrollReveal from "@/components/scroll-reveal";

export default function Stats() {
  const stats = [
    { value: "5M+", label: "AI interactions / month" },
    { value: "75%", label: "cut in QA analysis time" },
    { value: "55%", label: "reduction in resolution time" },
    { value: "10x", label: "credit volume growth sustained" },
  ];

  return (
    <ScrollReveal>
      <section className="py-16 border-t border-border">
        <p className="text-base font-mono text-muted mb-6">
          // metrics
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center sm:text-left">
              <p className="text-4xl sm:text-5xl font-bold text-accent tracking-tight">
                {s.value}
              </p>
              <p className="text-sm text-muted mt-1.5 leading-tight max-w-[160px]">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>
    </ScrollReveal>
  );
}
