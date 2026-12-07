"use client";
import { useState } from "react";
import { Star, SlidersHorizontal, ChevronDown } from "lucide-react";

export default function ProductTabs({ reviews = [] }: { reviews: any[] }) {
  const [activeTab, setActiveTab] = useState("Rating & Reviews");
  const tabs = ["Product Details", "Rating & Reviews", "FAQs"];

  return (
    <div className="w-full mt-12 md:mt-24 px-4 md:px-0 transition-colors">
      <div className="flex border-b border-gray-200 dark:border-gray-800">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 pb-3 md:pb-4 text-xs md:text-lg font-medium transition-colors ${
              activeTab === tab
                ? "border-b-2 border-black dark:border-white text-black dark:text-white"
                : "text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "Product Details" && (
        <div className="pt-8 text-black dark:text-white transition-colors">
          <h3 className="text-xl font-bold mb-4">Product Description</h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base leading-relaxed mb-6">
            Experience the perfect blend of style and comfort with our premium
            collection. Designed with meticulous attention to detail, this
            garment features a tailored fit that flatters all body types.
            Crafted from high-quality, breathable fabric, it ensures all-day
            comfort whether you're at work or out with friends. The versatile
            design makes it an essential addition to your wardrobe.
          </p>
          <h4 className="font-bold mb-2">Key Features:</h4>
          <ul className="list-disc pl-5 text-gray-600 dark:text-gray-400 text-sm md:text-base space-y-2">
            <li>100% Premium Cotton Material</li>
            <li>Breathable and lightweight fabric</li>
            <li>Modern tailored fit</li>
            <li>Fade-resistant colors</li>
          </ul>
        </div>
      )}

      {activeTab === "Rating & Reviews" && (
        <div className="pt-6 md:pt-8 transition-colors">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <h3 className="text-xl md:text-2xl font-bold text-black dark:text-white">
              All Reviews{" "}
              <span className="text-gray-400 text-sm font-normal">
                ({reviews.length})
              </span>
            </h3>

            <div className="flex items-center gap-2 w-full md:w-auto">
              <button className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#F0F0F0] dark:bg-[#1A1A1A] flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-800 shrink-0 text-black dark:text-white transition-colors">
                <SlidersHorizontal
                  size={16}
                  className="md:w-[18px] md:h-[18px]"
                />
              </button>
              <button className="bg-[#F0F0F0] dark:bg-[#1A1A1A] text-black dark:text-white px-3 md:px-6 py-2 md:py-2.5 rounded-full text-xs md:text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-800 transition flex items-center justify-center gap-1 md:gap-2 shrink-0">
                Latest <ChevronDown size={14} className="md:w-4 md:h-4" />
              </button>
              <button className="bg-black dark:bg-white text-white dark:text-black px-3 md:px-6 py-2 md:py-2.5 rounded-full text-xs md:text-sm font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition flex-1 md:flex-none shrink-0">
                Write a Review
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {reviews.map((review, index) => (
              <div
                key={review.id || index}
                className="border border-gray-200 dark:border-gray-800 rounded-[20px] p-5 md:p-6 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex text-[#FFC633]">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className="md:w-[18px] md:h-[18px]"
                          fill={i < 4 ? "currentColor" : "none"}
                          stroke="currentColor"
                        />
                      ))}
                    </div>
                    <button className="text-gray-400 hover:text-black dark:hover:text-white font-bold">
                      •••
                    </button>
                  </div>

                  <h4 className="font-bold text-base md:text-lg mb-2 flex items-center gap-2 text-black dark:text-white">
                    {review.user?.username || "Anonymous"}
                    <span className="bg-green-500 text-white rounded-full p-0.5">
                      <svg
                        width="10"
                        height="10"
                        className="md:w-3 md:h-3"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="4"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </span>
                  </h4>

                  <p className="text-gray-500 dark:text-gray-400 text-xs md:text-sm leading-relaxed mb-4 md:mb-6">
                    "{review.body}"
                  </p>
                </div>

                <p className="text-gray-400 dark:text-gray-500 text-[10px] md:text-xs font-medium">
                  Posted on August {14 + (index % 5)}, 2023
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 md:mt-10 text-center">
            <button className="border border-gray-300 dark:border-gray-700 text-black dark:text-white px-8 md:px-10 py-3 rounded-full text-sm md:text-base font-medium hover:bg-gray-50 dark:hover:bg-[#1A1A1A] transition w-full md:w-auto">
              Load More Reviews
            </button>
          </div>
        </div>
      )}

      {activeTab === "FAQs" && (
        <div className="pt-8 text-black dark:text-white transition-colors">
          <h3 className="text-xl font-bold mb-6">Frequently Asked Questions</h3>
          <div className="flex flex-col gap-4">
            <div className="border border-gray-200 dark:border-gray-800 rounded-xl p-4">
              <h4 className="font-bold mb-2">What is your return policy?</h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                We offer a 30-day return policy for all unused items in their
                original packaging.
              </p>
            </div>
            <div className="border border-gray-200 dark:border-gray-800 rounded-xl p-4">
              <h4 className="font-bold mb-2">How long does shipping take?</h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Standard shipping usually takes 3-5 business days. Express
                options are available at checkout.
              </p>
            </div>
            <div className="border border-gray-200 dark:border-gray-800 rounded-xl p-4">
              <h4 className="font-bold mb-2">Do you ship internationally?</h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Yes, we ship to most countries worldwide. Shipping costs will be
                calculated at checkout.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
