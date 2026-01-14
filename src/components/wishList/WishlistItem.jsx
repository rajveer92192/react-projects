import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { cartActions } from "../../store/slices/cart";
import { useDispatch } from "react-redux";
import { wishListActions } from "../../store/slices/wishList";

export default function WishlistItem({ item }) {
  const dispatch = useDispatch();

  const addToCart = () => {
    dispatch(cartActions.addProductToCart(item));
    dispatch(wishListActions.removeProductFromWishList(item.id));
  };

  const removeFromWishList = () => {
    dispatch(wishListActions.removeProductFromWishList(item.id));
  };

  return (
    <Card sx={{ maxWidth: 325, minHeight: 500 }} className="productItem">
      <img src={item.images[0]} alt={item.title} />
      <CardContent className="productDesc">
        <Typography gutterBottom variant="h5" component="div">
          {item.title}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {item.description}
        </Typography>
      </CardContent>
      <Box
        sx={[
          {
            display: "flex",
            flexDirection: { xs: "column-reverse", sm: "row" },
            alignItems: "end",
            flexGrow: 1,
            gap: 4,
            justifyContent: "flex-end",
          },
        ]}
      >
        <Button size="small" onClick={addToCart}>
          Add to cart
        </Button>
        <Button size="small" onClick={removeFromWishList}>
          Remove From Wish List
        </Button>
        
      </Box>
    </Card>
  );
}
