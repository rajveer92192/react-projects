import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Link } from "react-router";
import Container from "@mui/material/Container";

export default function OrderPlaced() {
  return (
    <Container
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        pt: { xs: 4, sm: 2 },
      }}
    >
      <Stack spacing={2}>
        <Typography variant="h1">📦</Typography>
        <Typography variant="h5">Thank you for your order!</Typography>
        <Typography variant="body1" sx={{ color: "text.secondary" }}>
          Your order number is
          <strong>&nbsp;#140396</strong>. We have emailed your order
          confirmation and will update you once its shipped.
        </Typography>
        <Link to="/orders">
          <Button
            variant="contained"
            sx={{ alignSelf: "start", width: { xs: "100%", sm: "auto" } }}
          >
            Go to my orders
          </Button>
        </Link>
      </Stack>
    </Container>
  );
}
