import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";
import { styled } from "@mui/material/styles";
import Sidebar, { SIDEBAR_WIDTH } from "./Sidebar";
import Navbar from "./Navbar";

const RootContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  height: "100vh",
  overflow: "hidden",
  backgroundColor: theme.palette.background.default,
}));

const MainContent = styled(Box)(({ theme }) => ({
  flexGrow: 1,
  height: "100vh",
  overflowY: "auto",
  width: `calc(100% - ${SIDEBAR_WIDTH}px)`,
  padding: theme.spacing(3),
  [theme.breakpoints.down("md")]: {
    width: "100%",
    padding: theme.spacing(2),
  },
}));

const NavbarSpacer = styled(Box)({
  minHeight: "88px",
});

const Layout: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <RootContainer>
      <Sidebar
        mobileOpen={mobileOpen}
        handleDrawerToggle={handleDrawerToggle}
      />
      <Navbar handleDrawerToggle={handleDrawerToggle} />
      <MainContent>
        <NavbarSpacer />
        <Outlet />
      </MainContent>
    </RootContainer>
  );
};

export default Layout;
