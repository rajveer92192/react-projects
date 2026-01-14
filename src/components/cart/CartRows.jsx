import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import CartTotals from "./CartTotals";
import { useDispatch, useSelector } from "react-redux";
import { Suspense } from "react";
import CartLoaderSkelton from "../skeletionLoaders/CartLoaderSkelton.jsx";
import { formatPriceWithCurrency } from "../../utilis/helper.js";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from "@mui/icons-material/Add";
import { cartActions } from "../../store/slices/cart.js";

function priceRow(qty, unit) {
  return qty * unit;
}

export default function ListCart() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.cart.products);

  const increaseQty = (itemId) => {
    dispatch(cartActions.increaseQty(itemId));
  };

  const decreaseQty = (itemId) => {
    dispatch(cartActions.decreaseQty(itemId));
  };

  return (
    <Suspense fallback={<CartLoaderSkelton />}>
      <>
        {products?.length > 0 &&
          products.map((row) => (
            <TableRow key={row.id}>
              <TableCell>{row.title}</TableCell>
              <TableCell align="center">
               <div className="rowBorderCartQty">
                 <IconButton aria-label="delete" onClick={() => decreaseQty(row.id)}>
                  {row.quantity == 1 ? <DeleteIcon /> : <RemoveIcon />}
                </IconButton>
                {row.quantity}
                <IconButton aria-label="add" onClick={() => increaseQty(row.id)}>
                  <AddIcon />
                </IconButton>
               </div>
              </TableCell>
              <TableCell align="right">
                {formatPriceWithCurrency(row.price)}
              </TableCell>
              <TableCell align="right">
                {formatPriceWithCurrency(priceRow(row.quantity, row.price))}
              </TableCell>
            </TableRow>
          ))}
        <CartTotals />
      </>
    </Suspense>
  );
}
