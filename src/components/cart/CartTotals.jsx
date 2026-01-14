import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import { useSelector } from "react-redux";
import { formatPriceWithCurrency } from "../../utilis/helper";

export default function CartTotals() {
 
  const cart = useSelector((state) => state.cart);

  return (
    <>
      <TableRow>
        <TableCell rowSpan={3} />
        <TableCell colSpan={2}>
          <strong>Subtotal</strong>
        </TableCell>
        <TableCell align="right">
          <strong>{formatPriceWithCurrency(cart.subTotalCost)}</strong>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell>
          <strong>Tax</strong>
        </TableCell>
        <TableCell align="right">
          <strong>{`${(0.07 * 100).toFixed(0)} %`}</strong>
        </TableCell>
        <TableCell align="right">
          <strong>{formatPriceWithCurrency(cart.totalTax)}</strong>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell colSpan={2}>
          <strong>Total</strong>
        </TableCell>
        <TableCell align="right">
          <strong>{formatPriceWithCurrency(cart.totalCost)}</strong>
        </TableCell>
      </TableRow>
    </>
  );
}
