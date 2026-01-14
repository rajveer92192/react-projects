import "./App.css";
import Container from "@mui/material/Container";
import Header from "./ui/Header.jsx";
import Footer from "./ui/Footer.jsx";
import { Outlet } from "react-router";

function AppLayout() {

  return (
    <div className="root-layout-bg">
      <Header />
      <Container
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: { xs: 4, sm: 8 },
          py: { xs: 8, sm: 10 },
          textAlign: { sm: "center", md: "left" },
        }}
      >
        <Outlet />
      </Container>
      <Footer />
    </div>
  );
}

export default AppLayout;
