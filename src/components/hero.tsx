import Image from "next/image";

export default function Hero() {
  return (
    <section className="py-28 sm:py-36">
      <Image
        src="/logo.svg"
        alt="Logo"
        width={100}
        height={77}
        className="mb-10"
        priority
      />

      <div className="space-y-2 mb-8 font-mono text-base text-muted">
        <p>
          <span className="text-accent">$</span> whoami
        </p>
        <p className="text-foreground font-semibold text-xl sm:text-2xl">
          Leonardo Penna de Lima
        </p>
        <p className="mt-4">
          <span className="text-accent">$</span> cat ~/title.txt
        </p>
        <p className="text-foreground font-medium sm:text-lg">
          Senior Product Manager — AI Products
        </p>
      </div>

      <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
        <span className="text-muted">Product Manager</span>
        <br />
        <span className="text-accent">&amp; Builder</span>
        <span className="cursor-blink" />
      </h1>

      <div className="mt-8 flex items-center gap-2">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-accent" />
        </span>
        <span className="text-base text-muted-bright font-mono">
          Building agentic AI at Mercado Libre · São Paulo, BR
        </span>
      </div>

      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-1.5 text-base font-mono text-muted">
        <a
          href="mailto:leonardo@doleo.com.br"
          className="hover:text-accent transition-colors"
        >
          leonardo@doleo.com.br
        </a>
        <span className="text-border">|</span>
        <a
          href="https://linkedin.com/in/leoplima"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent transition-colors"
        >
          linkedin
        </a>
        <span className="text-border">|</span>
        <a
          href="https://github.com/leop25"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-accent transition-colors"
        >
          github
        </a>
      </div>
    </section>
  );
}
