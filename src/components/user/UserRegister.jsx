import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import InputLabel from "@mui/material/InputLabel";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import visuallyHidden from "@mui/utils/visuallyHidden";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { userActions } from "../../store/slices/user";
import { useActionState } from "react";

export default function UserRegister() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const registerUserFromAction = async (prevState, formData) => {
    //await new Promise(resolve => setTimeout(resolve, 2000));
    dispatch(userActions.registerUser(Object.fromEntries(formData)));
    navigate("/products");
  };

  const [formState, formAction, isPending] = useActionState(
    registerUserFromAction,
    null
  );

  return (
    <Box
      id="hero"
      sx={(theme) => ({
        width: "100%",
        backgroundRepeat: "no-repeat",
        backgroundImage:
          "radial-gradient(ellipse 80% 50% at 50% -20%, hsl(210, 100%, 90%), transparent)",
        ...theme.applyStyles("dark", {
          backgroundImage:
            "radial-gradient(ellipse 80% 50% at 50% -20%, hsl(210, 100%, 16%), transparent)",
        }),
      })}
    >
      <Container
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          pt: { xs: 14, sm: 20 },
          pb: { xs: 8, sm: 12 },
        }}
      >
        <Stack
          spacing={2}
          useFlexGap
          sx={{ alignItems: "center", width: { xs: "100%", sm: "70%" } }}
        >
          <Typography
            variant="h1"
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: "center",
              fontSize: "clamp(3rem, 10vw, 3.5rem)",
            }}
          >
            Try our latest &nbsp;
            <Typography
              component="span"
              variant="h1"
              sx={(theme) => ({
                fontSize: "inherit",
                color: "primary.main",
                ...theme.applyStyles("dark", {
                  color: "primary.light",
                }),
              })}
            >
              products's
            </Typography>
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: { sm: "100%", md: "80%" },
            }}
          >
            This product is designed to deliver reliable performance, modern
            style, and everyday convenience. Crafted with quality materials and
            attention to detail, it offers durability and functionality you can
            depend on. Its thoughtful design ensures ease of use, making it
            suitable for both daily use and special occasions.
          </Typography>
          <form action={formAction}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1}
              useFlexGap
              sx={{ pt: 2, width: { xs: "100%", sm: "500px" } }}
            >
              <InputLabel htmlFor="email" sx={visuallyHidden}>
                Email
              </InputLabel>
              <TextField
                id="email"
                name="email"
                type="email"
                hiddenLabel
                size="small"
                required
                variant="outlined"
                aria-label="Enter your email address"
                placeholder="Your email address"
                fullWidth
                slotProps={{
                  htmlInput: {
                    autoComplete: "off",
                    "aria-label": "Enter your email address",
                  },
                }}
              />
              <Button
                variant="contained"
                color="primary"
                size="small"
                fullWidth
                type="submit"
                disabled={isPending}
              >
                {isPending ? "Registering User..." : "Explore Product's"}
                {formState}
              </Button>
            </Stack>
          </form>
        </Stack>
      </Container>
    </Box>
  );
}
