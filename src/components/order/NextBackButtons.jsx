import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";

export default function NextBackButtons({
  activeStep,
  handleNext,
  handleBack,
  steps,
}) {
  return (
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
        type="submit"
        sx={{ width: { xs: "100%", sm: "fit-content" } }}
      >
        {activeStep === steps.length - 1 ? "Place order" : "Next"}
      </Button>
    </Box>
  );
}
