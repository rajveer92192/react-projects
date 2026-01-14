import Container from "@mui/material/Container";
import OrderItem from "./OrderItem";
import { useSelector } from "react-redux";
import List from '@mui/material/List';

const ListOrders = () => {
  const orders = useSelector((state) => state.orderHistory);

  return (
    <Container
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pt: { xs: 4, sm: 2 },
      }}
    >
      <h1>Orders History</h1>
      {orders?.orders?.length > 0 ? (
        <List
          sx={{ width: "100%", bgcolor: "background.paper" }}
        >
          {orders?.orders.map((item) => (
            <OrderItem key={item.id} item={item} />
          ))}
        </List>
      ) : (
        <h2>No orders yet. Please visit our products.</h2>
      )}
    </Container>
  );
};

export default ListOrders;
