import { getShopProducts, getCategories, searchProducts } from "@/lib/api";
import ProductCard from "@/components/ProductCard";
import { DesktopSidebar, MobileFilterButton } from "@/components/FilterSidebar";
import Pagination from "@/components/Pagination";
import SortDropdown from "@/components/SortDropdown";
import Link from "next/link";
import { Suspense } from "react";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{
    category?: string;
    page?: string;
    q?: string;
    sortBy?: string;
    order?: string;
  }>;
}) {
  const resolvedParams = await searchParams;
  const currentCategory = resolvedParams.category || "";
  const currentPage = Number(resolvedParams.page) || 1;
  const searchQuery = resolvedParams.q || "";
  const sortBy = resolvedParams.sortBy || "";
  const order = resolvedParams.order || "asc";

  const limit = 9;
  const skip = (currentPage - 1) * limit;

  const [categories, productData] = await Promise.all([
    getCategories(),
    searchQuery
      ? searchProducts(searchQuery, limit, skip, sortBy, order)
      : getShopProducts(currentCategory, limit, skip, sortBy, order),
  ]);

  const products = productData.products;
  const totalProducts = productData.total;

  const pageTitle = searchQuery
    ? `Search results for "${searchQuery}"`
    : currentCategory
      ? currentCategory.replace(/-/g, " ")
      : "All Products";

  return (
    <div className="max-w-[1240px] mx-auto px-4 md:px-0 py-6 md:py-10">
      <div className="text-xs md:text-sm text-gray-500 mb-4 flex items-center gap-2">
        <Link href="/" className="hover:text-black">
          Home
        </Link>
        <span>&gt;</span>
        <Link href="/shop" className="hover:text-black">
          Shop
        </Link>
        <span>&gt;</span>
        <span className="text-black font-medium capitalize">{pageTitle}</span>
      </div>

      <div className="flex flex-col md:flex-row gap-6 md:gap-8">
        <Suspense
          fallback={
            <div className="w-[295px] hidden md:block bg-gray-100 animate-pulse rounded-[20px]"></div>
          }
        >
          <DesktopSidebar categories={categories} />
        </Suspense>

        <div className="flex-1 w-full">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <div className="flex justify-between items-center w-full md:w-auto">
              <h1 className="text-2xl md:text-[32px] font-black capitalize truncate max-w-[200px] md:max-w-none">
                {pageTitle}
              </h1>
              <div className="md:hidden">
                <Suspense fallback={null}>
                  <MobileFilterButton categories={categories} />
                </Suspense>
              </div>
            </div>

            <div className="flex items-center justify-between w-full md:w-auto gap-6 text-xs md:text-sm text-gray-500">
              <p>
                Showing {skip + 1}-{Math.min(skip + limit, totalProducts)} of{" "}
                {totalProducts} Products
              </p>
              <Suspense fallback={null}>
                <SortDropdown />
              </Suspense>
            </div>
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {products.map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-gray-500">
              No products found.
            </div>
          )}
          <Suspense fallback={null}>
            <Pagination total={totalProducts} limit={limit} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
