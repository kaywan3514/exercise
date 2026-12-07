"use client";

import { useCartStore } from "@/store/cartStore";
import Link from "next/link";
import Image from "next/image";
import { Trash2, Minus, Plus, ArrowRight, Tag } from "lucide-react";

export default function CartPage() {
  const { items, removeItem, updateQuantity } = useCartStore();

  const subtotal = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const discountAmount = subtotal * 0.2;
  const deliveryFee = 15;
  const total = subtotal - discountAmount + deliveryFee;

  if (items.length === 0) {
    return (
      <div className="max-w-[1240px] mx-auto px-4 py-20 text-center flex flex-col items-center transition-colors">
        <h1 className="text-4xl font-black uppercase mb-4 text-black dark:text-white">
          Your Cart is Empty
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          Looks like you haven't added anything to your cart yet.
        </p>
        <Link
          href="/shop"
          className="bg-black dark:bg-white text-white dark:text-black px-8 py-4 rounded-full font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1240px] mx-auto px-4 md:px-0 py-6 md:py-10 transition-colors">
      <div className="text-xs md:text-sm text-gray-500 dark:text-gray-400 mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-black dark:hover:text-white">
          Home
        </Link>{" "}
        <span>&gt;</span>
        <span className="text-black dark:text-white font-medium">Cart</span>
      </div>

      <h1 className="text-3xl md:text-[40px] font-black uppercase mb-6 text-black dark:text-white">
        Your Cart
      </h1>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 border border-gray-200 dark:border-gray-800 rounded-[20px] p-4 md:p-6 h-fit transition-colors">
          {items.map((item, index) => (
            <div key={`${item.id}-${item.size}-${item.color}`}>
              <div className="flex gap-3 md:gap-4 py-4">
                <div className="relative w-[100px] h-[100px] md:w-[124px] md:h-[124px] bg-[#F0EEED] dark:bg-[#1A1A1A] rounded-[12px] md:rounded-[16px] overflow-hidden shrink-0 transition-colors">
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    className="object-contain p-2"
                  />
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-base md:text-xl line-clamp-1 text-black dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-xs md:text-sm mt-1 text-black dark:text-white">
                        <span className="text-gray-500 dark:text-gray-400">
                          Size:
                        </span>{" "}
                        <span className="font-medium">{item.size}</span>
                      </p>
                      <p className="text-xs md:text-sm mt-0.5 text-black dark:text-white">
                        <span className="text-gray-500 dark:text-gray-400">
                          Color:
                        </span>{" "}
                        <span className="font-medium">{item.color}</span>
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(item.id, item.size, item.color)}
                      className="text-[#FF3333] hover:text-red-700 transition p-1"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>

                  <div className="flex justify-between items-end mt-2">
                    <p className="font-bold text-xl md:text-2xl text-black dark:text-white">
                      ${item.price}
                    </p>
                    <div className="flex items-center justify-between bg-[#F0F0F0] dark:bg-[#1A1A1A] rounded-full px-3 md:px-4 py-2 w-[100px] md:w-[120px] transition-colors text-black dark:text-white">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.size,
                            item.color,
                            item.quantity - 1,
                          )
                        }
                      >
                        <Minus size={16} />
                      </button>
                      <span className="font-medium text-sm md:text-base">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.size,
                            item.color,
                            item.quantity + 1,
                          )
                        }
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              {index !== items.length - 1 && (
                <hr className="border-gray-200 dark:border-gray-800 my-2" />
              )}
            </div>
          ))}
        </div>

        <div className="w-full lg:w-[500px] shrink-0 border border-gray-200 dark:border-gray-800 rounded-[20px] p-5 md:p-6 h-fit transition-colors">
          <h2 className="text-xl md:text-2xl font-bold mb-4 text-black dark:text-white">
            Order Summary
          </h2>

          <div className="flex flex-col gap-3 text-sm md:text-base mb-4 text-black dark:text-white">
            <div className="flex justify-between items-center">
              <span className="text-gray-500 dark:text-gray-400">Subtotal</span>
              <span className="font-bold">${subtotal}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-500 dark:text-gray-400">
                Discount (-20%)
              </span>
              <span className="font-bold text-[#FF3333]">
                -${discountAmount.toFixed(0)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-500 dark:text-gray-400">
                Delivery Fee
              </span>
              <span className="font-bold">${deliveryFee}</span>
            </div>
          </div>

          <hr className="border-gray-200 dark:border-gray-800 my-4" />

          <div className="flex justify-between items-center mb-6 text-lg md:text-xl font-bold text-black dark:text-white">
            <span>Total</span>
            <span>${total.toFixed(0)}</span>
          </div>

          <div className="flex gap-2 md:gap-3 mb-6">
            <div className="flex-1 bg-[#F0F0F0] dark:bg-[#1A1A1A] rounded-full px-3 md:px-4 py-3 flex items-center gap-2 transition-colors">
              <Tag size={18} className="text-gray-400 dark:text-gray-500" />
              <input
                type="text"
                placeholder="Add promo code"
                className="bg-transparent outline-none w-full text-xs md:text-sm text-black dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400"
              />
            </div>
            <button className="bg-black dark:bg-white text-white dark:text-black px-4 md:px-6 py-3 rounded-full font-medium text-xs md:text-sm hover:bg-gray-800 dark:hover:bg-gray-200 transition">
              Apply
            </button>
          </div>

          <Link
            href="/checkout"
            className="w-full bg-black dark:bg-white text-white dark:text-black py-3.5 md:py-4 rounded-full font-medium text-sm md:text-base hover:bg-gray-800 dark:hover:bg-gray-200 transition flex items-center justify-center gap-2"
          >
            Go to Checkout <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
}
