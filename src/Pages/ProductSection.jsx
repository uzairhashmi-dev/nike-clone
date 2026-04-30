import { Link } from "react-router-dom";

const ProductSection = () => {
  const products = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80",
      brand: "Nike",
      name: "Air Max 270",
      price: "$150",
      category: "Men's Shoes",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=800&q=80",
      brand: "Nike",
      name: "Air Force 1",
      price: "$120",
      category: "Women's Shoes",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=800&q=80",
      brand: "Nike",
      name: "Jordan 1 Mid",
      price: "$180",
      category: "Basketball Shoes",
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80",
      brand: "Nike",
      name: "Dunk Low",
      price: "$110",
      category: "Lifestyle Shoes",
    },
  ];

  return (
    <section className="w-full bg-white py-12 md:py-16 lg:py-20 px-4 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-black mb-3">
            Featured Collection
          </h2>
          <p className="text-gray-600 text-sm md:text-base lg:text-lg">
            Discover our latest arrivals and best sellers
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative w-full h-64 md:h-72 lg:h-80 bg-gray-100 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="p-4 md:p-5">
                <p className="text-orange-600 font-semibold text-xs md:text-sm mb-1">
                  {product.brand}
                </p>

                <h3 className="text-black font-bold text-lg md:text-xl mb-1">
                  {product.name}
                </h3>

                <p className="text-gray-500 text-sm mb-2">
                  {product.category}
                </p>

                <p className="text-black font-bold text-lg md:text-xl mb-4">
                  {product.price}
                </p>

                <Link
                  to={`/product/${product.id}`}
                  className="block w-full text-center px-6 py-3 bg-black text-white font-semibold rounded-full hover:bg-gray-800 transition-all duration-300 transform group-hover:scale-105"
                >
                  Shop Now
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10 md:mt-14">
          <Link
            to="/products"
            className="inline-block px-10 md:px-12 py-3 md:py-4 border-2 border-black text-black font-semibold rounded-full hover:bg-black hover:text-white transition-all duration-300 transform hover:scale-105"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
