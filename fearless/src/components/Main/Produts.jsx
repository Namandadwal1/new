import React from "react";
import gsap from "gsap";

function Products() {
  const products = [
    { img: "/images/shirt!!.png", name: "Trendy T-shirt", price: "₹2,300" },
    { img: "/images/product/1.png", name: "Trendy T-shirt", price: "₹2,300" },
    { img: "/images/product/2.png", name: "Trendy T-shirt", price: "₹2,300" },
    { img: "/images/product/3.png", name: "Trendy T-shirt", price: "₹2,300" },
    { img: "/images/product/4.png", name: "Trendy T-shirt", price: "₹2,300" },
    { img: "/images/shirt!!.png", name: "Trendy T-shirt", price: "₹2,300" },
    { img: "/images/shirt2.png", name: "Trendy T-shirt", price: "₹2,300" },
  ];

  const handleEnter = (e) => {
    const img = e.currentTarget.querySelector("img");

    gsap.to(img, {
      scale: 1.25,
      duration: 0.25,
      ease: "power2.out",
    });
  };

  const handleLeave = (e) => {
    const img = e.currentTarget.querySelector("img");

    gsap.to(img, {
      scale: 1,
      duration: 0.25,
      ease: "power2.out",
    });
  };

  return (
    <section className=" md:py-24 lg:py-28">
      {/* Title */}
      <div>
        <h1 className="font-[font5] text-center uppercase text-3xl md:text-4xl lg:text-5xl">
          Our Collection
        </h1>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-6 md:px-10 lg:px-20 mt-12">
        {products.map((product, index) => (
          <div
            key={index}
            className="group relative flex flex-col items-center bg-zinc-900 rounded-2xl p-6 w-full transition-all duration-300 hover:translate-y-[-6px]"
          >
            {/* Image */}
            <div
              onMouseEnter={handleEnter}
              onMouseLeave={handleLeave}
              className="mb-6 w-full h-48 bg-white rounded-xl shadow-xl border border-zinc-800 flex items-center justify-center overflow-visible"
            >
              <img
                className="max-h-[180px] w-auto object-contain"
                src={product.img}
                alt={product.name}
              />
            </div>

            {/* Details */}
            <div className="w-full space-y-2">
              <div className="flex justify-between items-start">
                <h2 className="text-white text-lg font-bold">
                  {product.name}
                </h2>
                <span className="text-zinc-500 text-xs font-medium bg-zinc-800 px-2 py-1 rounded">
                  New
                </span>
              </div>

              <p className="text-zinc-400 text-sm leading-relaxed">
                Premium minimalist design.
              </p>

              <h3 className="text-white font-semibold mt-2">
                Price {product.price}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;