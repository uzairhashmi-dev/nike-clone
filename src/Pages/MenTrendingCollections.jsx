const trendingItems = [
  {
    title: "Stride Collection",
    subtitle: "Embrace the Elements",
    image:
      "https://images.unsplash.com/photo-1628785523198-781513eb40ab?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fG1lbiUyMG91dGZpdCUyMGltYWdlJTIwbmlrZXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    title: "Nike x Stranger Things",
    subtitle: "Unleash Your Power",
    image:
      "https://images.unsplash.com/photo-1600525990321-9b74f0b86cdc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fG1lbiUyMG91dGZpdCUyMGltYWdlJTIwbmlrZXxlbnwwfHwwfHx8MA%3D%3D",
  },
];

export default function MenTrendingCollections() {
  return (
    <section className="py-12 px-6">
      <h2 className="text-3xl font-bold text-center mb-8">Trending Now</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {trendingItems.map((item, i) => (
          <div
            key={i}
            className="relative h-64 rounded-xl overflow-hidden shadow-lg"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0  bg-opacity-30"></div>

            <div className="absolute bottom-6 left-6 text-white">
              <h3 className="text-2xl font-semibold">{item.title}</h3>
              <p className="text-lg">{item.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
