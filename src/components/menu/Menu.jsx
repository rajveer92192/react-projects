import Container from "@mui/material/Container";
import ProductsLoaderSkelton from "../skeletionLoaders/ProductsLoaderSkelton";
import { useLoaderData } from "react-router";
import { lazy, Suspense } from "react";

const MenuItem = lazy(() => import("./MenuItem"));

const Menu = () => {
  const menu = useLoaderData();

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
      <h1>Our latest products</h1>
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
          {menu.map((item) => (
            <MenuItem key={item.id} item={item} />
          ))}
        </Suspense>
      </div>
    </Container>
  );
};

export default Menu;
