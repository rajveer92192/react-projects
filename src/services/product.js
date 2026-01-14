import { saveToLocal, loadFromLocal } from "../utilis/helper";

const apiUrl = "https://dummyjson.com";

export const getProducts = async () => {
  const data = loadFromLocal("products");

  if (data?.lenght > 0) {
    return data;
  }

  const response = await fetch(`${apiUrl}/products`);
  if (!response.ok)
    throw Error("Failed getting products. Please try again later");
  const { products } = await response.json();
  saveToLocal("products", products);
  return products;
};

export const getWishListProducts = async (wishListIds = []) => {
  const data = await getProducts();
  return await data.filter(d => wishListIds?.includes(d.id));
};
