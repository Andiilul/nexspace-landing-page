import { styled } from "@mui/material/styles";
import { Box } from "@mui/material";

const NavbarContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "1rem 2rem",
  backgroundColor: theme.palette.common.white,
}));

const Navbar = () => {
  return (
    <NavbarContainer>
      Navbar
    </NavbarContainer>
  );
};

export default Navbar;