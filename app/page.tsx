import Nav from "@/components/nav";
import Rings from "@/components/ring";

const PILLARS = [
  {
    title: "Learn",
    href: "#learn",
    description:
      "Clear, evidence-grounded guidance on attachment, discipline, and the everyday moments that shape a child's sense of safety.",
  },
  {
    title: "Research",
    href: "#research",
    description:
      "My final year study on parental warmth, control, and adolescent security — findings presented in plain language, not jargon.",
  },
  {
    title: "Book a Session",
    href: "#book",
    description:
      "A private consultation with me or a licensed psychologist, for parents who want guidance specific to their family.",
  },
];

export default function Home() {
  return (
    <div id="top" className="flex flex-col min-h-screen">
      <Nav />

      {/* Hero */}
      <section className="relative mx-auto max-w-6xl w-full px-6 pt-12 pb-24 md:pt-20 md:pb-32 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 relative z-10">
          <p className="font-mono text-xs tracking-widest uppercase text-sage mb-6">
            Warmth · Boundaries · Security
          </p>
          <h1 className="font-display text-4xl md:text-6xl leading-[1.05] text-ink mb-6">
            The architecture <br className="hidden md:block" />
            for a child&apos;s{" "}
            <em className="italic text-gold">sense of security</em>.
          </h1>
          <p className="text-ink/70 text-lg max-w-md mb-8 leading-relaxed">
            A space for parents and researchers alike, built on my final
            year study of how warmth and control shape adolescent
            development, and what it means for the families living it.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#research"
              className="bg-ink text-paper px-6 py-3 rounded-full text-sm hover:bg-ink/90 transition-colors"
            >
              Read the research
            </a>
            <a
              href="#book"
              className="border border-coral text-coral px-6 py-3 rounded-full text-sm hover:bg-coral hover:text-paper transition-colors"
            >
              Book a session
            </a>
          </div>
        </div>

        <div className="flex-1 flex justify-center items-center relative">
          <Rings className="w-72 h-72 md:w-96 md:h-96 animate-[pulse_6s_ease-in-out_infinite]" />
        </div>
      </section>

      {/* Pillars */}
      <section className="bg-ink text-paper py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-2xl md:text-3xl mb-12 max-w-xl">
            Three ways in
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            {PILLARS.map((pillar) => (
              <a
                key={pillar.title}
                href={pillar.href}
                className="group block border-t border-paper/20 pt-6 hover:border-gold transition-colors"
              >
                <h3 className="font-display text-xl mb-3 group-hover:text-gold transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-paper/70 text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="mt-auto py-10 px-6">
        <div className="mx-auto max-w-6xl flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-ink/50">
          <span>© {new Date().getFullYear()} Secure Base</span>
          <span className="font-mono">Built for families.</span>
        </div>
      </footer>
    </div>
  );
}