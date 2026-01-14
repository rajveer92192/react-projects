import Typography from "@mui/material/Typography";
import { useSelector } from "react-redux";
import SitemarkIcon from "../../ui/SitemarkIcon";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import { formatPriceWithCurrency } from "../../utilis/helper";

function Info() {
  const totalCost = useSelector((state) => state.cart.totalCost);
  return (
    <Grid
      size={{ xs: 12, sm: 5, lg: 4 }}
      sx={{
        display: { xs: "none", md: "flex" },
        flexDirection: "column",
        backgroundColor: "background.paper",
        borderRight: { sm: "none", md: "1px solid" },
        borderColor: { sm: "none", md: "divider" },
        alignItems: "start",
        pt: 16,
        px: 10,
        gap: 4,
      }}
    >
      <SitemarkIcon />
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          width: "100%",
          maxWidth: 500,
        }}
      >
        <Typography variant="subtitle2" sx={{ color: "text.secondary" }}>
          Total
        </Typography>
        <Typography variant="h4" gutterBottom>
          {formatPriceWithCurrency(totalCost)}
        </Typography>
      </Box>
    </Grid>
  );
}

export default Info;
