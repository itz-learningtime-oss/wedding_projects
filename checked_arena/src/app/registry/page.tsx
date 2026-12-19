const registryItems = [
  {
    id: 1,
    name: 'Le Creuset Dutch Oven',
    description: '28cm round, in Marseille (our kitchen color). For the slow Sunday braises.',
    price: 38900,
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
    url: 'https://www.lecreuset.com',
    purchased: true,
    purchasedBy: 'Rohan & Meera',
  },
  {
    id: 2,
    name: 'Honeymoon to Kyoto',
    description: 'Contribute toward our three-week trip through Japan. Every bit helps us pack more mochi.',
    price: 250000,
    image: 'https://images.pexels.com/photos/2122500/pexels-photo-2122500.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
    url: '#',
    purchased: false,
    purchasedBy: null,
    progress: 68,
  },
  {
    id: 3,
    name: 'Heritage Silver Dinner Set',
    description: '24-piece silver-plated dinner set from Rajasthan. A family heirloom in the making.',
    price: 85000,
    image: 'https://images.pexels.com/photos/28059307/pexels-photo-28059307.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
    url: '#',
    purchased: false,
    purchasedBy: null,
  },
  {
    id: 4,
    name: 'Espresso Machine — La Marzocco',
    description: 'For Priya. Because every marriage runs on good coffee.',
    price: 125000,
    image: 'https://images.pexels.com/photos/585753/pexels-photo-585753.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
    url: '#',
    purchased: true,
    purchasedBy: 'Karan & Isha',
  },
  {
    id: 5,
    name: 'Library — Complete Tagore Collection',
    description: 'Leather-bound, 22 volumes. A gift to our future selves.',
    price: 42000,
    image: 'https://images.pexels.com/photos/3788493/pexels-photo-3788493.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
    url: '#',
    purchased: false,
    purchasedBy: null,
  },
  {
    id: 6,
    name: 'Charitable Donation — Akshaya Patra',
    description: 'Feed 500 children for a month in our name. The best gift of all.',
    price: 25000,
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700',
    url: '#',
    purchased: false,
    purchasedBy: null,
  },
];

export default function RegistryPage() {
  const formatPrice = (p: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(p / 100);

  return (
    <>
      <section className="pt-20 pb-10 px-6 lg:px-10 bg-cream">
        <div className="mx-auto max-w-5xl text-center">
          <div className="gold-divider mb-4">
            <span className="text-xs tracking-[0.4em] uppercase">Registry</span>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl text-ink">Gifts we'll cherish</h1>
          <p className="mt-4 max-w-2xl mx-auto text-muted">
            Your presence is the greatest gift. But if you'd like to add something to our new
            beginning, here's a curated list of things we'll love forever.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-10 bg-ivory">
        <div className="mx-auto max-w-6xl grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {registryItems.map((item) => (
            <div
              key={item.id}
              className="group rounded-2xl overflow-hidden bg-ivory border border-gold/20 hover:shadow-xl transition"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {item.purchased && (
                  <div className="absolute top-4 right-4 bg-wine text-ivory px-3 py-1 text-[10px] uppercase tracking-[0.2em] rounded-full">
                    Claimed
                  </div>
                )}
                {'progress' in item && item.progress !== undefined && (
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-ink/70 backdrop-blur-sm">
                    <div className="text-[10px] text-white uppercase tracking-[0.2em] mb-1">
                      {item.progress}% funded
                    </div>
                    <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gold-light"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
              <div className="p-6">
                <h3 className="font-serif text-2xl text-ink mb-2">{item.name}</h3>
                <p className="text-sm text-muted leading-relaxed mb-4">{item.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-gold/20">
                  <div className="font-serif text-xl text-wine">{formatPrice(item.price)}</div>
                  {item.purchased ? (
                    <div className="text-xs text-muted">
                      by <span className="text-ink">{item.purchasedBy}</span>
                    </div>
                  ) : (
                    <button className="text-xs uppercase tracking-[0.2em] text-gold border-b border-gold/40 hover:border-gold pb-0.5">
                      Select Gift →
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
