"use client";

import { getProducts } from "@/app/api/client-api";
import { Product } from "@/app/types/types";
import { useEffect, useState } from "react";
import { useCart } from "@/app/hooks/useCart";
import { motion } from "motion/react";
import { Plus, ArrowRight } from "lucide-react";
import Link from "next/link";

/* ---------------- PRODUCT CARD ---------------- */

const ProductCard: React.FC<{
  product: Product;
  onAdd: (product: Product) => void;
}> = ({ product, onAdd }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative rounded-2xl overflow-hidden bg-gray-100 shadow-sm hover:shadow-xl transition-all duration-500">
        {/* Image */}
        <div className="aspect-[3/4] overflow-hidden">
          <img
            src={product.images?.[0] || "/placeholder.png"}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition duration-500" />

        {/* Add to Cart */}
        <button
          onClick={() => onAdd(product)}
          className="absolute bottom-4 right-4 bg-white text-black p-3 rounded-full shadow-md 
          opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 
          transition-all duration-300 hover:bg-black hover:text-white"
        >
          <Plus size={18} />
        </button>
      </div>

      {/* Info */}
      <div className="mt-4 space-y-1">
        <h3 className="text-base font-semibold text-gray-900 line-clamp-1">
          {product.title}
        </h3>
        <p className="text-xs text-gray-400 uppercase tracking-widest">
          {product.category?.name}
        </p>
        <p className="text-lg font-bold text-gray-900">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </motion.div>
  );
};

/* ---------------- MAIN COMPONENT ---------------- */

function Products_card() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getData = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  /* ---------------- STATES ---------------- */

  if (loading) {
    return (
      <div className="text-center mt-20 text-gray-500">
        Loading products...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center mt-20 text-red-500">{error}</div>
    );
  }

  if (!products.length) {
    return (
      <div className="text-center mt-20 text-gray-500">
        No products found.
      </div>
    );
  }

  /* ---------------- UI ---------------- */

  return (
    <div className="bg-white text-gray-900 pb-24">
      
      {/* ---------------- HERO ---------------- */}
      <section className="relative h-[75vh] lg:h-[90vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1920"
          alt="Hero"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60 flex items-center justify-center text-center">
          <div className="max-w-2xl px-6 text-white space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight">
                Refined Living.
                <br />
                <span className="text-white/80">Curated for You.</span>
              </h1>

              <p className="mt-6 text-lg text-white/90 max-w-md mx-auto">
                Discover our new collection of essential pieces designed for the modern lifestyle.
              </p>

              <button className="mt-8 inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-2xl hover:scale-[1.03] active:scale-95 transition-all">
                Shop Collection
                <ArrowRight size={20} />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ---------------- PRODUCTS ---------------- */}
      <section className="mt-24 lg:mt-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          
          <div className="flex items-end justify-between mb-14">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">
                Featured Products
              </h2>
              <p className="text-gray-500 mt-2">
                Our most loved pieces this season.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
            {products.map((product) => (
              <div key={product.id} className="group">
                <ProductCard product={product} onAdd={addToCart} />

                <Link
                  href={`/detail/${product.id}`}
                  className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:gap-2 transition-all"
                >
                  View details →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- NEWSLETTER ---------------- */}
      <section className="mt-32 py-24 bg-gray-50">
        <div className="max-w-2xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold mb-4">
            Join the Lumina Circle
          </h2>

          <p className="text-gray-600 mb-8">
            Subscribe to receive updates, access to exclusive deals, and more.
          </p>

          <form className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black/10"
              required
            />

            <button className="px-8 py-4 bg-black text-white rounded-full font-semibold hover:bg-gray-800 transition-colors">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Products_card;