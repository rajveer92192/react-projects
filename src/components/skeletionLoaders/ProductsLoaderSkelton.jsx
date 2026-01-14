import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import Card from "@mui/material/Card";

const ProductsLoaderSkelton = () => {
  return (
    <Card sx={{ maxWidth: 325, minHeight: 550 }} className="productItem">
      <Skeleton variant="rectangular" width={325} height={325} />
      <Box sx={{ pt: 0 }}>
        <Skeleton width="100%" height={100} />
      </Box>
      <Box sx={{ pt: 0 }}>
        <Skeleton variant="rectangular" width="100%" height={70} />
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column-reverse", sm: "row" },
          alignItems: "end",
          flexGrow: 1,
          gap: 10,
          justifyContent: "flex-end",
        }}
      >
        <Box sx={{ pt: 0, width: "100%" }}>
          <Skeleton width="100%" height={50} />
        </Box>
        <Box sx={{ pt: 0, width: "100%" }}>
          <Skeleton width="100%" height={50} />
        </Box>
      </Box>
    </Card>
  );
};

export default ProductsLoaderSkelton;
