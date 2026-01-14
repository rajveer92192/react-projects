import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import { Link } from "react-router-dom";
import { lazy, Suspense } from "react";
import ProductsLoaderSkelton from "../skeletionLoaders/ProductsLoaderSkelton";
import { getWishListProducts } from "../../services/product";

const WishlistItem = lazy(() => import("./WishlistItem"));

const WishList = () => {
  const {products} = useSelector((state) => state.wishList);
  const wishListProductsIds = products;
  const [wishListProducts, setWishListProducts] = useState([]);

  useEffect(() => {
    const getWishListProduct = async () => {
      const products = await getWishListProducts(wishListProductsIds);
      setWishListProducts(products);
    };
    getWishListProduct();
  }, [wishListProductsIds]);

  return (
    <Container
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pt: { xs: 4, sm: 2 },
        pb: { xs: 4, sm: 8 },
      }}
    >
      <h1>Wish List</h1>

      {wishListProducts?.length > 0 ? (
        <div className="productList">
          <Suspense
            fallback={
              <>
                <ProductsLoaderSkelton />
                <ProductsLoaderSkelton />
                <ProductsLoaderSkelton />
              </>
            }
          >
            {wishListProducts.map((item) => (
              <WishlistItem key={item.id} item={item} />
            ))}
          </Suspense>
        </div>
      ) : (
        <>
          <h2>
            No products in wish list. Please add products to wish list for
            future orders.
          </h2>
          <Link to="/products">
            <Button
              variant="contained"
              color="primary"
              size="small"
              type="submit"
            >
              Go To Products
            </Button>
          </Link>
        </>
      )}
    </Container>
  );
};

export default WishList;
