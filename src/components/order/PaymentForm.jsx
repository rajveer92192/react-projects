import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import MuiCard from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import OutlinedInput from "@mui/material/OutlinedInput";
import RadioGroup from "@mui/material/RadioGroup";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import AccountBalanceRoundedIcon from "@mui/icons-material/AccountBalanceRounded";
import CreditCardRoundedIcon from "@mui/icons-material/CreditCardRounded";
import SimCardRoundedIcon from "@mui/icons-material/SimCardRounded";
import WarningRoundedIcon from "@mui/icons-material/WarningRounded";
import { useActionState, useState } from "react";
import Button from "@mui/material/Button";
import { useDispatch, useSelector } from "react-redux";
import { orderActions } from "../../store/slices/order";

const Card = styled(MuiCard)(({ theme }) => ({
  border: "1px solid",
  borderColor: (theme.vars || theme).palette.divider,
  width: "100%",
  "&:hover": {
    background:
      "linear-gradient(to bottom right, hsla(210, 100%, 97%, 0.5) 25%, hsla(210, 100%, 90%, 0.3) 100%)",
    borderColor: "primary.light",
    boxShadow: "0px 2px 8px hsla(0, 0%, 0%, 0.1)",
    ...theme.applyStyles("dark", {
      background:
        "linear-gradient(to right bottom, hsla(210, 100%, 12%, 0.2) 25%, hsla(210, 100%, 16%, 0.2) 100%)",
      borderColor: "primary.dark",
      boxShadow: "0px 1px 8px hsla(210, 100%, 25%, 0.5) ",
    }),
  },
  [theme.breakpoints.up("md")]: {
    flexGrow: 1,
    maxWidth: `calc(50% - ${theme.spacing(1)})`,
  },
  variants: [
    {
      props: ({ selected }) => selected,
      style: {
        borderColor: (theme.vars || theme).palette.primary.light,
        ...theme.applyStyles("dark", {
          borderColor: (theme.vars || theme).palette.primary.dark,
        }),
      },
    },
  ],
}));

const PaymentContainer = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  width: "100%",
  height: 375,
  padding: theme.spacing(3),
  borderRadius: `calc(${theme.shape.borderRadius}px + 4px)`,
  border: "1px solid ",
  borderColor: (theme.vars || theme).palette.divider,
  background:
    "linear-gradient(to bottom right, hsla(220, 35%, 97%, 0.3) 25%, hsla(220, 20%, 88%, 0.3) 100%)",
  boxShadow: "0px 4px 8px hsla(210, 0%, 0%, 0.05)",
  [theme.breakpoints.up("xs")]: {
    height: 300,
  },
  [theme.breakpoints.up("sm")]: {
    height: 350,
  },
  ...theme.applyStyles("dark", {
    background:
      "linear-gradient(to right bottom, hsla(220, 30%, 6%, 0.2) 25%, hsla(220, 20%, 25%, 0.2) 100%)",
    boxShadow: "0px 4px 8px hsl(220, 35%, 0%)",
  }),
}));

const FormGrid = styled("div")(() => ({
  display: "flex",
  flexDirection: "column",
}));

export default function PaymentForm({ setActiveStep, setError }) {
  const [paymentType, setPaymentType] = useState("creditCard");
  const dispatch = useDispatch();
  const paymentDetails = useSelector((state) => state.order.payment);

  const handlePaymentTypeChange = (event) => {
    setPaymentType(event.target.value);
  };

  const paymentFromAction = (prevState, formData) => {
    dispatch(orderActions.savePayment(Object.fromEntries(formData)));
    setActiveStep((prevState) => prevState + 1);
    setError("");
  };

  const [formState, formAction, isPending] = useActionState(
    paymentFromAction,
    null
  );

  return (
    <form action={formAction}>
      <Stack spacing={{ xs: 3, sm: 6 }} useFlexGap>
        <FormControl component="fieldset" fullWidth>
          <RadioGroup
            aria-label="Payment options"
            name="paymentType"
            value={paymentType}
            onChange={handlePaymentTypeChange}
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 2,
            }}
          >
            <Card selected={paymentType === "creditCard"}>
              <CardActionArea
                onClick={() => setPaymentType("creditCard")}
                sx={{
                  ".MuiCardActionArea-focusHighlight": {
                    backgroundColor: "transparent",
                  },
                  "&:focus-visible": {
                    backgroundColor: "action.hover",
                  },
                }}
              >
                <CardContent
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
                >
                  <CreditCardRoundedIcon
                    fontSize="small"
                    sx={[
                      (theme) => ({
                        color: "grey.400",
                        ...theme.applyStyles("dark", {
                          color: "grey.600",
                        }),
                      }),
                      paymentType === "creditCard" && {
                        color: "primary.main",
                      },
                    ]}
                  />
                  <Typography sx={{ fontWeight: "medium" }}>Card</Typography>
                </CardContent>
              </CardActionArea>
            </Card>
            <Card selected={paymentType === "bankTransfer"}>
              <CardActionArea
                onClick={() => setPaymentType("bankTransfer")}
                sx={{
                  ".MuiCardActionArea-focusHighlight": {
                    backgroundColor: "transparent",
                  },
                  "&:focus-visible": {
                    backgroundColor: "action.hover",
                  },
                }}
              >
                <CardContent
                  sx={{ display: "flex", alignItems: "center", gap: 1 }}
                >
                  <AccountBalanceRoundedIcon
                    fontSize="small"
                    sx={[
                      (theme) => ({
                        color: "grey.400",
                        ...theme.applyStyles("dark", {
                          color: "grey.600",
                        }),
                      }),
                      paymentType === "bankTransfer" && {
                        color: "primary.main",
                      },
                    ]}
                  />
                  <Typography sx={{ fontWeight: "medium" }}>
                    Bank account
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </RadioGroup>
        </FormControl>
        {paymentType === "creditCard" && (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <PaymentContainer>
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography variant="subtitle2">Credit card</Typography>
                <CreditCardRoundedIcon sx={{ color: "text.secondary" }} />
              </Box>
              <SimCardRoundedIcon
                sx={{
                  fontSize: { xs: 48, sm: 56 },
                  transform: "rotate(90deg)",
                  color: "text.secondary",
                }}
              />
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  width: "100%",
                  gap: 2,
                }}
              >
                <FormGrid sx={{ flexGrow: 1 }}>
                  <FormLabel htmlFor="cardnumber" required>
                    Card number
                  </FormLabel>
                  <OutlinedInput
                    id="cardnumber"
                    name="cardnumber"
                    autoComplete="cardnumber"
                    placeholder="0000 0000 0000 0000"
                    required
                    size="small"
                    value={paymentDetails?.cardnumber}
                  />
                </FormGrid>
                <FormGrid sx={{ maxWidth: "20%" }}>
                  <FormLabel htmlFor="cvv" required>
                    CVV
                  </FormLabel>
                  <OutlinedInput
                    id="cvv"
                    name="cvv"
                    autoComplete="CVV"
                    placeholder="123"
                    required
                    size="small"
                    value={paymentDetails?.cvv}
                  />
                </FormGrid>
              </Box>
              <Box sx={{ display: "flex", gap: 2 }}>
                <FormGrid sx={{ flexGrow: 1 }}>
                  <FormLabel htmlFor="cardname" required>
                    Name
                  </FormLabel>
                  <OutlinedInput
                    id="cardname"
                    name="cardname"
                    autoComplete="cardname"
                    placeholder="John Smith"
                    required
                    size="small"
                    value={paymentDetails?.cardname}
                  />
                </FormGrid>
                <FormGrid sx={{ flexGrow: 1 }}>
                  <FormLabel htmlFor="cardexpiration" required>
                    Expiration date
                  </FormLabel>
                  <OutlinedInput
                    id="cardexpiration"
                    name="cardexpiration"
                    autoComplete="cardexpiration"
                    placeholder="MM/YY"
                    required
                    size="small"
                    value={paymentDetails?.cardexpiration}
                  />
                </FormGrid>
              </Box>
            </PaymentContainer>
          </Box>
        )}
        {paymentType === "bankTransfer" && (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <Alert severity="warning" icon={<WarningRoundedIcon />}>
              Your order will be processed once we receive the funds.
            </Alert>
            <Typography variant="subtitle1" sx={{ fontWeight: "medium" }}>
              Bank account
            </Typography>
            <Typography variant="body1" gutterBottom>
              Please transfer the payment to the bank account details shown
              below.
            </Typography>
            <Box sx={{ display: "flex", gap: 1 }}>
              <Typography variant="body1" sx={{ color: "text.secondary" }}>
                Bank:
              </Typography>
              <OutlinedInput
                id="bank"
                name="bank"
                autoComplete="bank"
                placeholder="Mastercredit"
                required
                size="small"
                value={paymentDetails?.bank}
              />
            </Box>
            <Box sx={{ display: "flex", gap: 1 }}>
              <Typography variant="body1" sx={{ color: "text.secondary" }}>
                Account number:
              </Typography>
              <OutlinedInput
                id="accountnumber"
                name="accountnumber"
                autoComplete="accountnumber"
                placeholder="1232355"
                required
                size="small"
                value={paymentDetails?.accountnumber}
              />
            </Box>
          </Box>
        )}
      </Stack>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1}
        useFlexGap
        sx={{ pt: 2, width: { xs: "100%", sm: "100%" } }}
      >
        <Button
          variant="contained"
          color="primary"
          size="small"
          type="submit"
          fullWidth
          disabled={isPending}
        >
          {isPending ? "Paying..." : "Pay Now"}
          {formState}
        </Button>
      </Stack>
      {formState}
    </form>
  );
}
