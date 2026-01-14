import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Stepper from "@mui/material/Stepper";

export default function MobileStepperTab({activeStep, steps}) {
  return (
    <Stepper
      id="mobile-stepper"
      activeStep={activeStep}
      alternativeLabel
      sx={{ display: { sm: "flex", md: "none" } }}
    >
      {steps.map((label) => (
        <Step
          sx={{
            ":first-of-type": { pl: 0 },
            ":last-child": { pr: 0 },
            "& .MuiStepConnector-root": { top: { xs: 6, sm: 12 } },
          }}
          key={label}
        >
          <StepLabel
            sx={{ ".MuiStepLabel-labelContainer": { maxWidth: "70px" } }}
          >
            {label}
          </StepLabel>
        </Step>
      ))}
    </Stepper>
  );
}
