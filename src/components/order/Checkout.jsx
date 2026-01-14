import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import AddressForm from "./AddressForm";
import Info from "./Info";
import PaymentForm from "./PaymentForm";
import ReviewOrder from "./ReviewOrder";
import OrderPlaced from "./OrderPlaced";
import DesktopStepperTab from "./DesktopStepperTab";
import Button from "@mui/material/Button";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Typography from "@mui/material/Typography";
import { removeSession } from "../../utilis/helper";
import { cartActions } from "../../store/slices/cart";
import { orderHistoryActions } from "../../store/slices/orderHistory";
const steps = ["Shipping address", "Payment details", "Review your order"];

export default function Checkout() {
  const { address, payment } = useSelector((state) => state.order);
  const cartItems = useSelector((state) => state.cart);
  const [activeStep, setActiveStep] = useState(0);
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  const handleNext = () => {
    if (activeStep == 0 && Object.keys(address).length === 0) {
      setError("Please fill the address details.");
      return;
    }
    if (activeStep == 1 && Object.keys(payment).length === 0) {
      setError("Please fill the payment details.");
      return;
    }
    if (activeStep == 2) {
      dispatch(orderHistoryActions.saveOrdersInHistory(cartItems));
      dispatch(cartActions.clearCart());
      removeSession("user_cart");
    }
    setError("");
    setActiveStep(activeStep + 1);
  };

  const handleBack = () => {
    setActiveStep(activeStep - 1);
  };

  function getStepContent(step) {
    switch (step) {
      case 0:
        return (
          <AddressForm setActiveStep={setActiveStep} setError={setError} />
        );
      case 1:
        return (
          <PaymentForm setActiveStep={setActiveStep} setError={setError} />
        );
      case 2:
        return <ReviewOrder />;
      default:
        throw new Error("Unknown step");
    }
  }

  return (
    <>
      {activeStep === steps.length ? (
        <OrderPlaced />
      ) : (
        <Grid
          container
          sx={{
            pt: { xs: 4, sm: 2 },
          }}
        >
          {activeStep < steps.length && <Info />}

          <Grid
            size={{ sm: 12, md: 7, lg: 8 }}
            sx={{
              display: "flex",
              flexDirection: "column",
              maxWidth: "100%",
              width: "100%",
              backgroundColor: {
                xs: "transparent",
                sm: "background.default",
              },
              alignItems: "start",
              pt: { xs: 0, sm: 16 },
              px: { xs: 2, sm: 10 },
              gap: { xs: 4, md: 8 },
            }}
          >
            <DesktopStepperTab activeStep={activeStep} steps={steps} />

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                flexGrow: 1,
                width: "100%",
                maxWidth: { sm: "100%", md: 600 },
                maxHeight: "720px",
                gap: { xs: 5, md: "none" },
              }}
            >
              {getStepContent(activeStep)}

              {error && (
                <Typography variant="subtitle2" color="red">
                  * {error}
                </Typography>
              )}
              <Box
                sx={[
                  {
                    display: "flex",
                    flexDirection: { xs: "column-reverse", sm: "row" },
                    alignItems: "end",
                    flexGrow: 1,
                    gap: 1,
                    pb: { xs: 12, sm: 0 },
                    mt: { xs: 2, sm: 0 },
                    mb: "60px",
                  },
                  activeStep !== 0
                    ? { justifyContent: "space-between" }
                    : { justifyContent: "flex-end" },
                ]}
              >
                {activeStep !== 0 && (
                  <Button
                    startIcon={<ChevronLeftRoundedIcon />}
                    onClick={handleBack}
                    variant="text"
                    sx={{ display: { xs: "none", sm: "flex" } }}
                  >
                    Previous
                  </Button>
                )}
                {activeStep !== 0 && (
                  <Button
                    startIcon={<ChevronLeftRoundedIcon />}
                    onClick={handleBack}
                    variant="outlined"
                    fullWidth
                    sx={{ display: { xs: "flex", sm: "none" } }}
                  >
                    Previous
                  </Button>
                )}
                <Button
                  variant="contained"
                  endIcon={<ChevronRightRoundedIcon />}
                  onClick={handleNext}
                  sx={{ width: { xs: "100%", sm: "fit-content" } }}
                >
                  {activeStep === steps.length - 1 ? "Place order" : "Next"}
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
      )}
    </>
  );
}
