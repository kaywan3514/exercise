"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
// import { supabase } from "@/lib/supabaseClient";
import { getSupabase } from "@/lib/supabaseClient";
import Image from "next/image";
import {
  Package,
  Clock,
  CheckCircle2,
  User,
  LogOut,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

interface DBOrder {
  id: string;
  created_at: string;
  items: any[];
  total_amount: number;
  status: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();
  const [orders, setOrders] = useState<DBOrder[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    const fetchOrders = async () => {
      try {
        const {
          data: { user: authUser },
        } = await supabase.auth.getUser();
        if (!authUser) return;

        const { data, error } = await supabase
          .from("orders")
          .select("*")
          .eq("user_id", authUser.id)
          .order("created_at", { ascending: false });

        if (error) throw error;
        setOrders(data || []);
      } catch (err) {
        console.error("Error fetching orders:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, [isAuthenticated, router]);

  if (!isAuthenticated) return null;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Processing":
        return <Clock size={16} className="text-yellow-500" />;
      case "Shipped":
        return <Package size={16} className="text-blue-500" />;
      case "Delivered":
        return <CheckCircle2 size={16} className="text-green-500" />;
      default:
        return <Clock size={16} />;
    }
  };
  const supabase = getSupabase();
  return (
    <div className="max-w-[1240px] mx-auto px-4 md:px-0 py-10 min-h-[70vh]">
      <h1 className="text-3xl md:text-[40px] font-black uppercase mb-8 text-black dark:text-white">
        My Account
      </h1>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="w-full lg:w-[300px] shrink-0">
          <div className="bg-[#F0F0F0] dark:bg-[#1A1A1A] rounded-[20px] p-6 border border-gray-200 dark:border-gray-800 transition-colors">
            <div className="w-20 h-20 bg-black text-white dark:bg-white dark:text-black rounded-full flex items-center justify-center text-3xl font-black mb-4 transition-colors">
              {user?.firstName?.charAt(0) || <User />}
            </div>
            <h2 className="text-xl font-bold text-black dark:text-white">
              {user?.firstName} {user?.lastName}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
              {user?.username}@shop.co
            </p>

            <div className="flex flex-col gap-2 border-t border-gray-300 dark:border-gray-700 pt-4">
              <Link
                href="/wishlist"
                className="flex items-center justify-between text-sm font-medium text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-300 py-2 transition-colors"
              >
                My Wishlist <ChevronRight size={16} />
              </Link>
              <Link
                href="/cart"
                className="flex items-center justify-between text-sm font-medium text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-300 py-2 transition-colors"
              >
                My Cart <ChevronRight size={16} />
              </Link>
              <button
                onClick={() => {
                  logout();
                  router.push("/");
                }}
                className="flex items-center justify-between text-sm font-medium text-red-500 hover:text-red-700 py-2 mt-2 border-t border-gray-300 dark:border-gray-700 pt-4 transition-colors"
              >
                Logout <LogOut size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1">
          <h2 className="text-2xl font-bold mb-6 text-black dark:text-white">
            Order History
          </h2>

          {isLoading ? (
            <div className="text-center py-10 text-gray-500 dark:text-gray-400">
              Loading orders...
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-16 bg-[#F9F9F9] dark:bg-[#1A1A1A] rounded-[20px] border border-gray-200 dark:border-gray-800 transition-colors">
              <Package size={48} className="mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500 dark:text-gray-400 mb-4">
                You haven't placed any orders yet.
              </p>
              <Link
                href="/shop"
                className="bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-full font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-4  max-h-[600px] overflow-y-auto pr-2 scrollbar-hide">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="border border-gray-200 dark:border-gray-800 rounded-[20px] p-5 md:p-6 bg-white dark:bg-[#0A0A0A] transition-colors"
                >
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-100 dark:border-gray-800 pb-4 mb-4 gap-2">
                    <div>
                      <span className="text-gray-500 dark:text-gray-400 text-xs">
                        Order ID
                      </span>
                      <p className="font-bold text-black dark:text-white truncate max-w-[150px]">
                        #{order.id.slice(0, 8).toUpperCase()}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400 text-xs">
                        Date
                      </span>
                      <p className="font-bold text-black dark:text-white">
                        {new Date(order.created_at).toLocaleDateString(
                          "en-US",
                          { month: "short", day: "numeric", year: "numeric" },
                        )}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400 text-xs">
                        Total
                      </span>
                      <p className="font-bold text-black dark:text-white">
                        ${order.total_amount.toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 bg-[#F0F0F0] dark:bg-[#1A1A1A] px-3 py-1.5 rounded-full transition-colors">
                      {getStatusIcon(order.status)}
                      <span className="text-xs font-bold text-black dark:text-white">
                        {order.status}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    {order.items.map((item: any, index: number) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="relative w-12 h-12 bg-[#F0EEED] dark:bg-[#1A1A1A] rounded-lg overflow-hidden shrink-0 transition-colors">
                          <Image
                            src={item.thumbnail}
                            alt={item.title}
                            fill
                            className="object-contain p-1"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-bold line-clamp-1 text-black dark:text-white">
                            {item.title}
                          </h4>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Qty: {item.quantity} | Size: {item.size}
                          </p>
                        </div>
                        <span className="text-sm font-bold text-black dark:text-white">
                          ${item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
