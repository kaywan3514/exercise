import { render, screen, fireEvent } from "@testing-library/react";
import ProductCard from "../ProductCard";
import { Product } from "@/lib/types";

jest.mock("@/store/wishlistStore", () => ({
  useWishlistStore: () => ({
    toggleWishlist: jest.fn(),
    isInWishlist: jest.fn().mockReturnValue(false),
  }),
}));

const mockProduct: Product = {
  id: 1,
  title: "Stylish T-Shirt",
  price: 100,
  discountPercentage: 20,
  rating: 4.5,
  thumbnail: "/test.jpg",
};

describe("ProductCard Component", () => {
  it("renders the product title and final price correctly", () => {
    render(<ProductCard product={mockProduct} />);

    expect(screen.getByText("Stylish T-Shirt")).toBeInTheDocument();

    expect(screen.getByText("$80")).toBeInTheDocument();

    expect(screen.getByText("$100")).toBeInTheDocument();

    expect(screen.getByText("-20%")).toBeInTheDocument();
  });
});
