const timeline = [
  {
    date: 'June 2019',
    title: 'First Meeting',
    description:
      'Two strangers at a Bangalore coffee shop. A shared table, a borrowed charger, and a conversation that lasted three hours.',
  },
  {
    date: 'December 2020',
    title: 'The First Trip',
    description:
      'Coorg in December. Fog, filter coffee, and the moment we realized this was more than a fleeting spark.',
  },
  {
    date: 'March 2022',
    title: 'Moving In Together',
    description:
      'A tiny Indiranagar apartment. Two wardrobes, one bookshelf, countless arguments about where the spice rack belongs.',
  },
  {
    date: 'February 14, 2024',
    title: 'The Proposal',
    description:
      'Back at that same coffee shop. He recreated the exact table, the exact coffee, and dropped to one knee.',
  },
  {
    date: 'June 15, 2024',
    title: 'The Wedding',
    description:
      'Families from three continents. A mandap draped in ten thousand jasmine flowers. And the start of everything after.',
  },
];

export default function StoryPage() {
  return (
    <>
      <section className="relative h-[60vh] min-h-[440px] overflow-hidden">
        <img
          src="https://images.pexels.com/photos/31412714/pexels-photo-31412714.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=2000"
          alt="Story hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-6">
          <div className="gold-divider mb-4 text-white/80">
            <span className="text-xs tracking-[0.4em] uppercase">Our Story</span>
          </div>
          <h1 className="font-serif text-5xl md:text-7xl">From coffee to forever</h1>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-10 bg-ivory">
        <div className="mx-auto max-w-3xl">
          <p className="font-serif text-2xl md:text-3xl text-center leading-relaxed text-ink italic">
            "We didn't plan a fairy tale — we built a life, one small moment at a time.
            <br />These are the ones we'll keep."
          </p>

          <div className="mt-20 relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gold/30" />

            {timeline.map((item, i) => (
              <div
                key={item.date}
                className={`relative mb-16 flex ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } items-center gap-8`}
              >
                <div className="hidden md:block md:w-1/2" />
                <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gold border-4 border-ivory shadow-lg z-10" />
                <div className="md:w-1/2 pl-10 md:pl-0 md:px-8">
                  <div className="text-xs tracking-[0.3em] uppercase text-gold mb-2">
                    {item.date}
                  </div>
                  <h3 className="font-serif text-3xl text-ink mb-3">{item.title}</h3>
                  <p className="text-muted leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-10 bg-cream">
        <div className="mx-auto max-w-5xl grid md:grid-cols-3 gap-6">
          {[
            'https://images.pexels.com/photos/6735253/pexels-photo-6735253.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800',
            'https://images.pexels.com/photos/30198636/pexels-photo-30198636.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800',
            'https://images.pexels.com/photos/15861606/pexels-photo-15861606.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800',
          ].map((url, i) => (
            <img
              key={i}
              src={url}
              alt="Memory"
              className="rounded-xl w-full h-72 object-cover hover:scale-[1.02] transition-transform duration-500"
            />
          ))}
        </div>
      </section>
    </>
  );
}
