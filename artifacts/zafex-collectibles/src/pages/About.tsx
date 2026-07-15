import Layout from '@/components/layout/Layout';

export default function About() {
  return (
    <Layout>
      {/* Hero */}
      <section className="bg-[hsl(var(--bg-deep))] py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('/images/1781973414614_armour_suit.jpeg')] bg-cover bg-center mix-blend-overlay"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white uppercase tracking-[4px] mb-6">
            The Zafex Story
          </h1>
          <p className="text-secondary font-serif tracking-[2px] uppercase text-sm md:text-base">
            Forging History in Meerut, India
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-lg prose-stone dark:prose-invert mx-auto">
            <p className="lead text-2xl font-serif text-foreground text-center leading-relaxed mb-12 border-b border-border pb-12">
              Zafex Enterprises, operating under the hallmark <strong>Zafex Collectibles & Zafs</strong>, is a premier workshop dedicated to the preservation and perfection of historical armoring techniques.
            </p>

            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="font-serif font-bold text-2xl tracking-widest uppercase mb-6 text-primary">Our Workshop</h2>
                <p>
                  Located in the historic manufacturing hub of Meerut, Uttar Pradesh, our forge brings together master craftsmen whose skills have been honed over decades. We do not mass-produce; we craft. Every rivet in a chainmail hauberk, every flute in a Gothic breastplate, and every stitch in our leather gambesons is executed with deliberate intent.
                </p>
                <p className="mt-4">
                  Our clientele spans the globe, including serious historical collectors, museum curators, professional re-enactors, and high-end film and theater productions seeking absolute authenticity.
                </p>
              </div>
              <div className="bg-card p-4 border border-border shadow-lg transform rotate-2">
                <img src="/images/1781973437284_round_wooden_shield.jpeg" alt="Craftsmanship" className="w-full h-auto" />
              </div>
            </div>

            <div className="bg-muted p-12 text-center border border-border mb-16">
              <h2 className="font-serif font-bold text-2xl tracking-widest uppercase mb-6 text-foreground">Our Philosophy</h2>
              <p className="max-w-2xl mx-auto italic font-serif">
                "Steel remembers the shape it was given. We ensure that shape honors the legacy of those who first carried it into battle."
              </p>
            </div>

            <h2 className="font-serif font-bold text-2xl tracking-widest uppercase mb-6 text-primary">The Process</h2>
            <p>
              We source only high-grade materials: premium high-carbon steels, pure brass and bronze for fittings, and top-grain leathers for our straps and clothing. Our process involves a rigorous combination of historical study and applied metallurgy. Whether we are creating a standardized Viking round shield or a bespoke Milanese full plate harness customized to your exact measurements, the standard remains uncompromising.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}