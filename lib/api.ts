const BASE_URL = "https://dummyjson.com";

export async function getProducts(limit: number = 4, skip: number = 0) {
  const res = await fetch(
    `${BASE_URL}/products?limit=${limit}&skip=${skip}&select=title,price,discountPercentage,rating,thumbnail`,
  );
  if (!res.ok) throw new Error("Failed to fetch products");
  const data = await res.json();
  return data.products;
}

export async function getSingleProduct(id: string) {
  if (!id) throw new Error("Product ID is required");
  const res = await fetch(`${BASE_URL}/products/${id}`);
  if (!res.ok) throw new Error("Failed to fetch product");
  return res.json();
}

export async function getComments(limit: number = 10, skip: number = 10) {
  const res = await fetch(
    `${BASE_URL}/comments?limit=${limit}&skip=${skip}&select=body,user`,
  );
  if (!res.ok) throw new Error("Failed to fetch comments");
  const data = await res.json();
  return data.comments;
}

export async function getReviews(limit: number = 6) {
  const res = await fetch(`${BASE_URL}/comments?limit=${limit}`);
  if (!res.ok) throw new Error("Failed to fetch reviews");
  const data = await res.json();
  return data.comments;
}

export async function getRelatedClothes(limit: number = 4) {
  const res = await fetch(
    `${BASE_URL}/products/category/mens-shirts?limit=${limit}`,
  );
  if (!res.ok) throw new Error("Failed to fetch related products");
  const data = await res.json();
  return data.products;
}

export async function getShopProducts(
  categorySlug: string = "",
  limit: number = 9,
  skip: number = 0,
  sortBy: string = "",
  order: string = "asc",
) {
  let url = `${BASE_URL}/products?limit=${limit}&skip=${skip}`;
  if (categorySlug)
    url = `${BASE_URL}/products/category/${categorySlug}?limit=${limit}&skip=${skip}`;
  if (sortBy) url += `&sortBy=${sortBy}&order=${order}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch shop products");
  return res.json();
}

export async function searchProducts(
  query: string,
  limit: number = 9,
  skip: number = 0,
  sortBy: string = "",
  order: string = "asc",
) {
  let url = `${BASE_URL}/products/search?q=${query}&limit=${limit}&skip=${skip}`;
  if (sortBy) url += `&sortBy=${sortBy}&order=${order}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to search products");
  return res.json();
}

export async function getCategories() {
  const res = await fetch(`${BASE_URL}/products/categories`);
  if (!res.ok) throw new Error("Failed to fetch categories");
  const data = await res.json();
  return data.map((cat: any) => (typeof cat === "string" ? cat : cat.name));
}

export async function loginUser(username: string, password: string) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, expiresInMins: 60 }),
  });
  if (!res.ok) throw new Error("Invalid credentials");
  return res.json();
}
