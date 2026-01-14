import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import Paper from "@mui/material/Paper";
import CartHeader from "./CartHeader";
import CartRows from "./CartRows";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {cartActions} from "../../store/slices/cart"

export default function ListCart() {
  const cartProducts = useSelector((state) => state.cart.totalProducts);
  const dispatch = useDispatch();

  const clearCart = () => {
    dispatch(cartActions.clearCart());
  }

  return (
    <Container
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pt: { xs: 4, sm: 2 },
      }}
    >
      <h1>Cart Details</h1>
      {cartProducts > 0 ? (
        <>
          <TableContainer component={Paper}>
            <Table sx={{ minWidth: 700 }} aria-label="spanning table">
              <CartHeader />
              <TableBody>
                <CartRows />
              </TableBody>
            </Table>
          </TableContainer>
          <Container
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "flex-end",
              flexWrap: "wrap-reverse",
              gap: 5,
              pt: { xs: 2, sm: 2 },
              pr: { xs: 0, sm: 0 },
            }}
          >
            <Link to="/checkout">
              <Button
                variant="contained"
                color="primary"
                size="small"
                sx={{ minWidth: "fit-content" }}
              >
                Checkout Now
              </Button>
            </Link>

            <Button
                variant="contained"
                color="primary"
                size="small"
                sx={{ minWidth: "fit-content" }}
                onClick={clearCart}
              >
                Clear Cart
              </Button>
          </Container>
        </>
      ) : (
        <>
          <h2>No products in cart. Please add products to cart.</h2>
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
}
