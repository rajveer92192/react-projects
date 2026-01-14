import { styled, alpha } from "@mui/material/styles";
import Box from "@mui/material/Box";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import MenuItem from "@mui/material/MenuItem";
import Drawer from "@mui/material/Drawer";
import MenuIcon from "@mui/icons-material/Menu";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import ColorModeIconDropdown from "./ColorModeIconDropdown";
import Sitemark from "./SitemarkIcon";
import Badge, { badgeClasses } from "@mui/material/Badge";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCartOutlined";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router";
import { userActions } from "../store/slices/user";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexShrink: 0,
  borderRadius: `calc(${theme.shape.borderRadius}px + 8px)`,
  backdropFilter: "blur(24px)",
  border: "1px solid",
  borderColor: (theme.vars || theme).palette.divider,
  backgroundColor: theme.vars
    ? `rgba(${theme.vars.palette.background.defaultChannel} / 0.4)`
    : alpha(theme.palette.background.default, 0.4),
  boxShadow: (theme.vars || theme).shadows[1],
  padding: "8px 12px",
}));

const CartBadge = styled(Badge)`
  & .${badgeClasses.badge} {
    top: -12px;
    right: -6px;
  }
`;

export default function Header() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  const totalCartItems = useSelector((state) => state.cart.totalProducts);
  const { user } = useSelector((state) => state.user);
  const wishListPrrducts = useSelector((state) => state.wishList.products);

  const isUserAuthenciated = user?.id ? true : false;

  const handleLogout = () => {
    dispatch(userActions.logOutUser());
  };
  return (
    <AppBar
      position="fixed"
      enableColorOnDark
      sx={{
        boxShadow: 0,
        bgcolor: "transparent",
        backgroundImage: "none",
        mt: "calc(var(--template-frame-height, 0px) + 28px)",
      }}
    >
      <Container maxWidth="lg">
        <StyledToolbar variant="dense" disableGutters>
          <Box
            sx={{ flexGrow: 1, display: "flex", alignItems: "center", px: 0 }}
          >
            <Sitemark />
            <Box sx={{ display: { xs: "none", md: "flex" } }}>
              <Link to="/products">
                <Button variant="text" color="info" size="small">
                  Products
                </Button>
              </Link>
              {isUserAuthenciated && (
                <>
                  <Link to="/cart">
                    <Button variant="text" color="info" size="small">
                      Cart
                    </Button>
                  </Link>
                  <Link to="/wishlist">
                    <Button variant="text" color="info" size="small">
                      WishList
                    </Button>
                  </Link>
                  <Link to="/orders">
                    <Button variant="text" color="info" size="small">
                      Orders
                    </Button>
                  </Link>
                </>
              )}
            </Box>
          </Box>
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              gap: 1,
              alignItems: "center",
            }}
          >
            {isUserAuthenciated && (
              <>
                <IconButton onClick={() => navigate("/wishList")}>
                  <FavoriteBorderIcon fontSize="small" />
                  <CartBadge
                    badgeContent={wishListPrrducts?.length}
                    color="primary"
                    overlap="circular"
                  />
                </IconButton>

                <IconButton onClick={() => navigate("/cart")}>
                  <ShoppingCartIcon fontSize="small" />
                  <CartBadge
                    badgeContent={totalCartItems}
                    color="primary"
                    overlap="circular"
                  />
                </IconButton>
              </>
            )}

            <Link to="/">
              {isUserAuthenciated ? (
                <Button
                  color="primary"
                  variant="text"
                  size="small"
                  onClick={handleLogout}
                >
                  Log out
                </Button>
              ) : (
                <Button color="primary" variant="text" size="small">
                  Sign in
                </Button>
              )}
            </Link>
            {isUserAuthenciated && <ColorModeIconDropdown />}
          </Box>
          
          <Box sx={{ display: { xs: "flex", md: "none" }, gap: 1 }}>
            <ColorModeIconDropdown size="medium" />
            <IconButton aria-label="Menu button" onClick={toggleDrawer(true)}>
              <MenuIcon />
            </IconButton>
            <Drawer
              anchor="top"
              open={open}
              onClose={toggleDrawer(false)}
              PaperProps={{
                sx: {
                  top: "var(--template-frame-height, 0px)",
                },
              }}
            >
              <Box sx={{ p: 2, backgroundColor: "background.default" }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                  }}
                >
                  <IconButton onClick={toggleDrawer(false)}>
                    <CloseRoundedIcon />
                  </IconButton>
                </Box>

                <MenuItem>
                  <Link className="links" to="/products">
                    PRODUCTS
                  </Link>
                </MenuItem>
                {isUserAuthenciated && (
                  <>
                    <MenuItem>
                      <Link className="links" to="/cart">
                        CART
                      </Link>
                    </MenuItem>
                    <MenuItem>
                      <Link className="links" to="/orders">
                        ORDERS
                      </Link>
                    </MenuItem>
                    <MenuItem>
                      <Link className="links" to="/wishlist">
                        WISHLIST
                      </Link>
                    </MenuItem>
                  </>
                )}
                <Divider sx={{ my: 3 }} />
                <MenuItem>
                  {isUserAuthenciated ? (
                    <Link to="/">
                      <Button color="primary" variant="contained" fullWidth  onClick={handleLogout}>
                        Logout
                      </Button>
                    </Link>
                  ) : (
                    <Link to="/">
                      <Button color="primary" variant="contained" fullWidth>
                        Sign In
                      </Button>
                    </Link>
                  )}
                </MenuItem>
              </Box>
            </Drawer>
          </Box>
        </StyledToolbar>
      </Container>
    </AppBar>
  );
}
