import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";

export default function CartHeader() {
  return (
    <TableHead>
      <TableRow>
        <TableCell align="center" colSpan={3}>
          <strong>Details</strong>
        </TableCell>
        <TableCell align="right">
          <strong>Price</strong>
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell>
          <strong>Title</strong>
        </TableCell>
        <TableCell align="center">
          <strong>Qty</strong>
        </TableCell>
        <TableCell align="right">
          <strong>Price</strong>
        </TableCell>
        <TableCell align="right">
          <strong>Sum</strong>
        </TableCell>
      </TableRow>
    </TableHead>
  );
}
