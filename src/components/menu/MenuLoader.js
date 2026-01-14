import { getProducts } from "../../services/product";

const MenuLoader = async () => {
    const products = await getProducts();
    return products;
}

export default MenuLoader;