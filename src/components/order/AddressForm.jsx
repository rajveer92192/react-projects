import FormLabel from "@mui/material/FormLabel";
import Grid from "@mui/material/Grid";
import OutlinedInput from "@mui/material/OutlinedInput";
import { styled } from "@mui/material/styles";
import { useActionState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { orderActions } from "../../store/slices/order";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";

const FormGrid = styled(Grid)(() => ({
  display: "flex",
  flexDirection: "column",
}));

export default function AddressForm({ setActiveStep, setError }) {
  const addressDetails = useSelector((state) => state.order.address);
  const dispatch = useDispatch();

  const addressFormAction = (prevState, formData) => {
    dispatch(orderActions.saveAddress(Object.fromEntries(formData)));
    setActiveStep((prevState) => prevState + 1);
    setError("");
  };

  const [formState, formAction, isPending] = useActionState(
    addressFormAction,
    null
  );

  return (
    <form action={formAction}>
      <Grid container spacing={3}>
        <FormGrid size={{ xs: 12, md: 6 }}>
          <FormLabel htmlFor="firstname" required>
            First name
          </FormLabel>
          <OutlinedInput
            id="firstname"
            name="firstname"
            type="name"
            placeholder="John"
            autoComplete="first name"
            required
            size="small"
            value={addressDetails?.firstname}
          />
        </FormGrid>
        <FormGrid size={{ xs: 12, md: 6 }}>
          <FormLabel htmlFor="lastname" required>
            Last name
          </FormLabel>
          <OutlinedInput
            id="lastname"
            name="lastname"
            type="lastname"
            placeholder="Snow"
            autoComplete="last name"
            required
            size="small"
            value={addressDetails?.lastname}
          />
        </FormGrid>
        <FormGrid size={{ xs: 12 }}>
          <FormLabel htmlFor="address1" required>
            Address line 1
          </FormLabel>
          <OutlinedInput
            id="address1"
            name="address1"
            type="address1"
            placeholder="Street name and number"
            autoComplete="shipping address-line1"
            required
            size="small"
            value={addressDetails?.address1}
          />
        </FormGrid>
        <FormGrid size={{ xs: 12 }}>
          <FormLabel htmlFor="address2">Address line 2</FormLabel>
          <OutlinedInput
            id="address2"
            name="address2"
            type="address2"
            placeholder="Apartment, suite, unit, etc. (optional)"
            autoComplete="shipping address-line2"
            required
            size="small"
            value={addressDetails?.address2}
          />
        </FormGrid>
        <FormGrid size={{ xs: 6 }}>
          <FormLabel htmlFor="city" required>
            City
          </FormLabel>
          <OutlinedInput
            id="city"
            name="city"
            type="city"
            placeholder="New York"
            autoComplete="City"
            required
            size="small"
            value={addressDetails?.city}
          />
        </FormGrid>
        <FormGrid size={{ xs: 6 }}>
          <FormLabel htmlFor="state" required>
            State
          </FormLabel>
          <OutlinedInput
            id="state"
            name="state"
            type="state"
            placeholder="NY"
            autoComplete="State"
            required
            size="small"
            value={addressDetails?.state}
          />
        </FormGrid>
        <FormGrid size={{ xs: 6 }}>
          <FormLabel htmlFor="zip" required>
            Zip / Postal code
          </FormLabel>
          <OutlinedInput
            id="zip"
            name="zip"
            type="zip"
            placeholder="12345"
            autoComplete="shipping postal-code"
            required
            size="small"
            value={addressDetails?.zip}
          />
        </FormGrid>
        <FormGrid size={{ xs: 6 }}>
          <FormLabel htmlFor="country" required>
            Country
          </FormLabel>
          <OutlinedInput
            id="country"
            name="country"
            type="country"
            placeholder="United States"
            autoComplete="shipping country"
            required
            size="small"
            value={addressDetails?.country}
          />
        </FormGrid>
      </Grid>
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
          {isPending ? "Saving Address..." : "Save Address"}
          {formState}
        </Button>
      </Stack>
      {formState}
    </form>
  );
}
