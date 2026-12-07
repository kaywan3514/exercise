"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
// import { supabase } from "@/lib/supabaseClient";
import { getSupabase } from "@/lib/supabaseClient";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const discountAmount = subtotal * 0.2;
  const deliveryFee = 15;
  const total = subtotal - discountAmount + deliveryFee;
  const supabase = getSupabase();
  if (items.length === 0) {
    return (
      <div className="max-w-[1240px] mx-auto px-4 py-20 text-center flex flex-col items-center">
        <h1 className="text-3xl md:text-4xl font-black uppercase mb-4 text-black dark:text-white transition-colors">
          Your Cart is Empty
        </h1>
        <Link
          href="/shop"
          className="bg-black dark:bg-white text-white dark:text-black px-8 py-3.5 rounded-full font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition mt-4"
        >
          Go back to Shop
        </Link>
      </div>
    );
  }
  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    try {
      const {
        data: { session },
        error: sessionError,
      } = await supabase.auth.getSession();

      if (sessionError || !session) {
        toast.error("Please log in again to place an order.");
        router.push("/login");
        return;
      }

      const authUser = session.user;

      const { error } = await supabase.from("orders").insert({
        user_id: authUser.id,
        items: items,
        total_amount: total,
        status: "Processing",
      });

      if (error) {
        console.error("Supabase Insert Error:", JSON.stringify(error, null, 2));
        throw error;
      }

      clearCart();
      toast.success("Order placed successfully! Thank you for shopping.", {
        duration: 4000,
      });
      router.push("/profile");
    } catch (err: any) {
      toast.error("Failed to place order. Please try again.");
      console.error("Full Error:", err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-[1240px] mx-auto px-4 md:px-0 py-10 transition-colors">
      <h1 className="text-3xl md:text-[40px] font-black uppercase mb-8 text-black dark:text-white transition-colors">
        Checkout
      </h1>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1">
          <form onSubmit={handlePlaceOrder} className="flex flex-col gap-8">
            <div>
              <h2 className="text-xl font-bold mb-4 text-black dark:text-white transition-colors">
                Shipping Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="First Name"
                  defaultValue={user?.firstName || ""}
                  required
                  className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition-colors"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  defaultValue={user?.lastName || ""}
                  required
                  className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition-colors"
                />
              </div>
              <div className="flex flex-col gap-4">
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition-colors"
                />
                <input
                  type="text"
                  placeholder="Street Address"
                  required
                  className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition-colors"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="City"
                    required
                    className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition-colors"
                  />
                  <input
                    type="text"
                    placeholder="Postal Code"
                    required
                    className="w-full bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-full px-5 py-3.5 outline-none focus:ring-2 focus:ring-black/10 dark:focus:ring-white/20 text-sm transition-colors"
                  />
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-4 text-black dark:text-white transition-colors">
                Payment Details
              </h2>
              <div className="bg-[#F0F0F0] dark:bg-[#1A1A1A] rounded-2xl p-4 md:p-6 flex flex-col gap-4 transition-colors">
                <label className="flex items-center gap-3 bg-white dark:bg-[#0A0A0A] p-4 rounded-xl border border-gray-200 dark:border-gray-800 cursor-pointer transition-colors">
                  <input
                    type="radio"
                    name="payment"
                    id="card"
                    defaultChecked
                    className="w-4 h-4 accent-black dark:accent-white"
                  />
                  <span className="font-medium text-sm text-black dark:text-white">
                    Credit / Debit Card
                  </span>
                </label>
                <label className="flex items-center gap-3 p-4 rounded-xl cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    id="paypal"
                    className="w-4 h-4 accent-black dark:accent-white"
                  />
                  <span className="font-medium text-sm text-black dark:text-white">
                    PayPal
                  </span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full bg-black dark:bg-white text-white dark:text-black py-4 rounded-full font-medium text-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition flex items-center justify-center gap-2 mt-4 disabled:opacity-70"
            >
              {isProcessing ? "Processing..." : ` Pay $${total.toFixed(0)}`}
              {!isProcessing && <ArrowRight size={20} />}
            </button>
          </form>
        </div>

        <div className="w-full lg:w-[450px] shrink-0 border border-gray-200 dark:border-gray-800 rounded-[20px] p-6 h-fit sticky top-24 transition-colors">
          <h2 className="text-xl font-bold mb-6 text-black dark:text-white transition-colors">
            Order Summary
          </h2>

          <div className="flex flex-col gap-4 max-h-[350px] overflow-y-auto scrollbar-hide mb-6 pr-2">
            {items.map((item) => (
              <div
                key={`${item.id}-${item.size}`}
                className="flex gap-4 items-center"
              >
                <div className="relative w-[70px] h-[70px] bg-[#F0EEED] dark:bg-[#1A1A1A] rounded-lg overflow-hidden shrink-0 transition-colors">
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    className="object-contain p-1"
                  />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-sm md:text-base line-clamp-1 text-black dark:text-white">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    Qty: {item.quantity} | Size: {item.size}
                  </p>
                  <p className="text-sm font-bold mt-1 text-black dark:text-white">
                    ${item.price * item.quantity}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <hr className="border-gray-200 dark:border-gray-800 my-4 transition-colors" />

          <div className="flex flex-col gap-3 text-sm mb-4 transition-colors">
            <div className="flex justify-between text-black dark:text-white">
              <span className="text-gray-500 dark:text-gray-400">Subtotal</span>
              <span className="font-bold">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-black dark:text-white">
              <span className="text-gray-500 dark:text-gray-400">
                Discount (-20%)
              </span>
              <span className="font-bold text-[#FF3333]">
                -${discountAmount.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-black dark:text-white">
              <span className="text-gray-500 dark:text-gray-400">
                Delivery Fee
              </span>
              <span className="font-bold">${deliveryFee.toFixed(2)}</span>
            </div>
          </div>

          <hr className="border-gray-200 dark:border-gray-800 my-4 transition-colors" />

          <div className="flex justify-between items-center font-bold text-xl text-black dark:text-white transition-colors">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
