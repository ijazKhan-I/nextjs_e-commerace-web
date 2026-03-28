"use client";

import { useEffect, useState } from "react";
import { getProductById } from "@/app/api/client-api";
import { useCart } from "@/app/hooks/useCart";
import { useParams } from "next/navigation";
import Button from "@/app/components/ui/button";
import { motion } from "motion/react";
import { ShoppingCart } from "lucide-react";

const Product_detail = () => {
  const { id } = useParams();
  const parsedId = Number(id);

  const { addToCart } = useCart();

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!parsedId || Number.isNaN(parsedId)) return;

    const fetchData = async () => {
      try {
        const data = await getProductById(parsedId);
        setProduct(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [parsedId]);

  if (loading) {
    return (
      <div className="text-center mt-20 text-gray-500">
        Loading product...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center mt-20 text-red-500">
        Product not found.
      </div>
    );
  }

  return (
    <div className="bg-white text-gray-900 min-h-screen py-16 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        
        {/* IMAGE SECTION */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl overflow-hidden bg-gray-100 shadow-lg"
        >
          <img
            src={product.images?.[0] || "/placeholder.png"}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* DETAILS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-6"
        >
          {/* Category */}
          {product.category && (
            <span className="text-sm uppercase tracking-widest text-gray-400">
              {product.category.name}
            </span>
          )}

          {/* Title */}
          <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
            {product.title}
          </h1>

          {/* Price */}
          <p className="text-3xl font-semibold text-gray-900">
            ${product.price.toFixed(2)}
          </p>

          {/* Description */}
          <p className="text-gray-600 leading-relaxed max-w-lg">
            {product.description}
          </p>

          {/* CTA */}
          <div className="flex items-center gap-4 mt-4">
            <Button
              onClick={() => addToCart(product)}
              className="flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 transition-all active:scale-95"
            >
              <ShoppingCart size={18} />
              Add to Cart
            </Button>
          </div>

          {/* Extra Info */}
          <div className="border-t pt-6 mt-6 text-sm text-gray-500 space-y-2">
            <p>✔ Free shipping on orders over $50</p>
            <p>✔ 30-day return guarantee</p>
            <p>✔ Secure checkout</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Product_detail;