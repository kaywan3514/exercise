import { useCartStore } from "../cartStore";
import { CartItem } from "../cartStore";

const mockProduct: CartItem = {
  id: 1,
  title: "Test T-shirt",
  price: 100,
  thumbnail: "/test.jpg",
  quantity: 1,
  size: "Large",
  color: "Red",
};

describe("Cart Store", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] });
  });

  it("should add a new item to the cart", () => {
    const { addItem } = useCartStore.getState();
    addItem(mockProduct);

    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].title).toBe("Test T-shirt");
  });

  it("should increase quantity if the same item is added", () => {
    const { addItem } = useCartStore.getState();
    addItem(mockProduct);
    addItem(mockProduct);

    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(2);
  });

  it("should update item quantity correctly", () => {
    const { addItem, updateQuantity } = useCartStore.getState();
    addItem(mockProduct);

    updateQuantity(1, "Large", "Red", 5);
    const { items } = useCartStore.getState();

    expect(items[0].quantity).toBe(5);
  });

  it("should remove an item from the cart", () => {
    const { addItem, removeItem } = useCartStore.getState();
    addItem(mockProduct);
    removeItem(1, "Large", "Red");

    const { items } = useCartStore.getState();
    expect(items).toHaveLength(0);
  });
});
