import ScrollReveal from "@/components/scroll-reveal";

export default function Footer() {
  return (
    <ScrollReveal>
      <footer className="py-20 border-t border-border">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div>
          <p className="text-base font-mono text-accent">$ exit</p>
          <p className="text-sm text-muted mt-1">
            Leonardo Penna de Lima &copy; {new Date().getFullYear()}
          </p>
        </div>
        <div className="flex gap-6 text-base font-mono text-muted">
          <a
            href="mailto:leonardo@doleo.com.br"
            className="hover:text-accent transition-colors"
          >
            ~/email
          </a>
          <a
            href="https://linkedin.com/in/leoplima"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            ~/linkedin
          </a>
        </div>
      </div>
    </footer>
    </ScrollReveal>
  );
}
