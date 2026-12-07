import Link from "next/link";
import { Mail } from "lucide-react";
import { FaFacebookF, FaTwitter, FaInstagram, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="mt-16 md:mt-20 relative transition-colors duration-300">
      <div className="max-w-[1240px] mx-auto px-4 md:px-0">
        <div className="bg-black dark:bg-[#1A1A1A] text-white rounded-[20px] p-6 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 -mb-16 md:-mb-24 relative z-10 text-center md:text-left transition-colors">
          <h2 className="text-2xl md:text-[40px] font-black leading-[1.1] max-w-[500px] uppercase">
            STAY UPTO DATE ABOUT OUR LATEST OFFERS
          </h2>
          <div className="flex flex-col gap-3 w-full md:max-w-[350px]">
            <div className="bg-white text-black rounded-full px-4 py-3 flex items-center gap-2">
              <Mail size={20} className="text-gray-400" />
              <input
                type="email"
                placeholder="Enter your email address"
                className="outline-none w-full text-sm text-black bg-transparent"
              />
            </div>
            <button className="bg-white text-black font-medium rounded-full py-3 hover:bg-gray-200 transition">
              Subscribe to Newsletter
            </button>
          </div>
        </div>
      </div>

      <div className="bg-[#F0F0F0] dark:bg-[#0A0A0A] pt-24 md:pt-36 pb-8 transition-colors">
        <div className="max-w-[1240px] mx-auto px-4 md:px-0">
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12 mb-12">
            <div className="col-span-2 lg:col-span-1 flex flex-col gap-4 md:gap-6 text-black dark:text-white">
              <h3 className="text-2xl md:text-3xl font-black tracking-tighter">
                SHOP.CO
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-xs md:text-sm">
                We have clothes that suits your style and which you're proud to
                wear. From women to men.
              </p>
              <div className="flex gap-3">
                <Link
                  href="/info/FaFacebook Page"
                  className="w-8 h-8 rounded-full bg-white dark:bg-[#1A1A1A] border border-gray-200 dark:border-gray-800 flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition"
                >
                  <FaFacebookF size={14} />
                </Link>
                <Link
                  href="/info/FaInstagram Page"
                  className="w-8 h-8 rounded-full bg-white dark:bg-[#1A1A1A] border border-gray-200 dark:border-gray-800 flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition"
                >
                  <FaInstagram size={14} />
                </Link>

                <Link
                  href="/info/customer-support"
                  className="w-8 h-8 rounded-full bg-white dark:bg-[#1A1A1A] border border-gray-200 dark:border-gray-800 flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition"
                >
                  <FaFacebookF size={14} />
                </Link>

                <Link
                  href="/info/FaTwitter Page"
                  className="w-8 h-8 rounded-full bg-white dark:bg-[#1A1A1A] border border-gray-200 dark:border-gray-800 flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition"
                >
                  <FaTwitter size={14} />
                </Link>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-xs md:text-sm mb-3 md:mb-4 tracking-widest text-black dark:text-white">
                COMPANY
              </h4>
              <ul className="flex flex-col gap-2 md:gap-3 text-xs md:text-sm text-gray-500 dark:text-gray-400">
                <li>
                  <Link
                    href="/info/about"
                    className="hover:text-black dark:hover:text-white transition"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="/info/features"
                    className="hover:text-black dark:hover:text-white transition"
                  >
                    Features
                  </Link>
                </li>

                <li>
                  <Link
                    href="/info/Works"
                    className="hover:text-black dark:hover:text-white transition"
                  >
                    Works
                  </Link>
                </li>
                <li>
                  <Link
                    href="/info/Carrer"
                    className="hover:text-black dark:hover:text-white transition"
                  >
                    Career
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-xs md:text-sm mb-3 md:mb-4 tracking-widest text-black dark:text-white">
                HELP
              </h4>
              <ul className="flex flex-col gap-2 md:gap-3 text-xs md:text-sm text-gray-500 dark:text-gray-400">
                <li>
                  <Link
                    href="/info/customer-support"
                    className="hover:text-black dark:hover:text-white transition"
                  >
                    Customer Support
                  </Link>
                </li>

                <li>
                  <Link
                    href="/info/Delivery-Details"
                    className="hover:text-black dark:hover:text-white transition"
                  >
                    Delivery-Details
                  </Link>
                </li>

                <li>
                  <Link
                    href="/info/Terms-Condations"
                    className="hover:text-black dark:hover:text-white transition"
                  >
                    Terms-Condations
                  </Link>
                </li>

                <li>
                  <Link
                    href="/info/Privacy Policy"
                    className="hover:text-black dark:hover:text-white transition"
                  >
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-xs md:text-sm mb-3 md:mb-4 tracking-widest text-black dark:text-white">
                FAQ
              </h4>
              <ul className="flex flex-col gap-2 md:gap-3 text-xs md:text-sm text-gray-500 dark:text-gray-400">
                <li>
                  <Link
                    href="/info/Account"
                    className="hover:text-black dark:hover:text-white transition"
                  >
                    Account
                  </Link>
                </li>

                <li>
                  <Link
                    href="/info/ Manage Deliveries"
                    className="hover:text-black dark:hover:text-white transition"
                  >
                    Manage Deliveries
                  </Link>
                </li>

                <li>
                  <Link
                    href="/info/Orders"
                    className="hover:text-black dark:hover:text-white transition"
                  >
                    Orders
                  </Link>
                </li>

                <li>
                  <Link
                    href="/info/Payments"
                    className="hover:text-black dark:hover:text-white transition"
                  >
                    Payments
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-xs md:text-sm mb-3 md:mb-4 tracking-widest text-black dark:text-white">
                RESOURCES
              </h4>
              <ul className="flex flex-col gap-2 md:gap-3 text-xs md:text-sm text-gray-500 dark:text-gray-400">
                <li>
                  <Link
                    href="/info/Free eBooks"
                    className="hover:text-black dark:hover:text-white transition"
                  >
                    Free eBooks
                  </Link>
                </li>

                <li>
                  <Link
                    href="/info/Development Tutorial"
                    className="hover:text-black dark:hover:text-white transition"
                  >
                    Development Tutorial
                  </Link>
                </li>

                <li>
                  <Link
                    href="#"
                    className="hover:text-black dark:hover:text-white transition"
                  >
                    How to - Blog
                  </Link>
                </li>

                <li>
                  <Link
                    href="/info/Youtube Playlist"
                    className="hover:text-black dark:hover:text-white transition"
                  >
                    Youtube Playlist
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-300 dark:border-gray-800 pt-6 flex flex-col items-center md:flex-row md:justify-between gap-4">
            <p className="text-[10px] md:text-sm text-gray-500 dark:text-gray-400">
              Shop.co © 2000-2023, All Rights Reserved
            </p>
            <div className="flex gap-1.5 md:gap-2">
              <span className="bg-white dark:bg-[#1A1A1A] px-2 py-1 rounded-md border border-gray-200 dark:border-gray-800 text-[10px] md:text-xs font-bold text-blue-800 dark:text-blue-400 cursor-pointer">
                <li>
                  <Link
                    href="/info/VISA"
                    className="hover:text-black dark:hover:text-white transition"
                  >
                    VISA
                  </Link>
                </li>
              </span>
              <span className="bg-white dark:bg-[#1A1A1A] px-2 py-1 rounded-md border border-gray-200 dark:border-gray-800 text-[10px] md:text-xs font-bold text-red-500 cursor-pointer">
                <li>
                  <Link
                    href="/info/MC"
                    className="hover:text-black dark:hover:text-white transition"
                  >
                    MC
                  </Link>
                </li>
              </span>
              <span className="bg-white dark:bg-[#1A1A1A] px-2 py-1 rounded-md border border-gray-200 dark:border-gray-800 text-[10px] md:text-xs font-bold text-blue-600 dark:text-blue-400 cursor-pointer">
                <li>
                  <Link
                    href="/info/PayPal"
                    className="hover:text-black dark:hover:text-white transition"
                  >
                    PayPal
                  </Link>
                </li>
              </span>
              <span className="bg-white dark:bg-[#1A1A1A] px-2 py-1 rounded-md border border-gray-200 dark:border-gray-800 text-[10px] md:text-xs font-bold text-black dark:text-white cursor-pointer">
                Pay
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
