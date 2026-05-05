import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Divider,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import HomeIcon from "@mui/icons-material/HomeRounded";
import InventoryIcon from "@mui/icons-material/Inventory2Rounded";

export const SIDEBAR_WIDTH = 300;

const DrawerContainer = styled(Box)(({ theme }) => ({
  width: SIDEBAR_WIDTH,
  flexShrink: 0,
  [theme.breakpoints.down("md")]: {
    width: 0,
  },
}));

const DrawerPaperStyle = {
  boxSizing: "border-box" as const,
  width: SIDEBAR_WIDTH,
  background: "#FFFFFF",
  borderRight: "1px solid #d6d3ff;",
};

const StyledTemporaryDrawer = styled(Drawer)(({ theme }) => ({
  [theme.breakpoints.up("md")]: {
    display: "none",
  },
  "& .MuiDrawer-paper": DrawerPaperStyle,
}));

const StyledPermanentDrawer = styled(Drawer)(({ theme }) => ({
  display: "none",
  [theme.breakpoints.up("md")]: {
    display: "block",
  },
  "& .MuiDrawer-paper": DrawerPaperStyle,
}));

const BrandBox = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1.5),
}));

const Logo = styled(Box)({
  width: 40,
  height: 40,
  borderRadius: "12px",
  background: "#6C63FF",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: 800,
  fontSize: "1.1rem",
  color: "#fff",
});

const BrandTypography = styled(Typography)({
  color: "#1A1A2E",
  fontWeight: 700,
  letterSpacing: "-0.5px",
});

const StyledDivider = styled(Divider)({
  borderColor: "#d6d3ff",
});

const StyledList = styled(List)(({ theme }) => ({
  padding: theme.spacing(2, 1.5),
  flex: 1,
}));

const StyledListItemButton = styled(ListItemButton, {
  shouldForwardProp: (prop) => prop !== "active",
})<{ active?: boolean }>(({ active }) => ({
  borderRadius: "10px",
  marginBottom: "4px",
  padding: "10px 16px",
  transition: "all 0.2s ease",
  backgroundColor: active ? "#EAE8FF" : "transparent",
  "&:hover": {
    backgroundColor: active ? "#E0DDFF" : "#F5F4FF",
  },
}));

const StyledListItemIcon = styled(ListItemIcon, {
  shouldForwardProp: (prop) => prop !== "active",
})<{ active?: boolean }>(({ active }) => ({
  minWidth: 40,
  color: active ? "#6C63FF" : "#5A5A7A",
}));

const menuItems = [
  { text: "Home", icon: <HomeIcon />, path: "/" },
  { text: "Products", icon: <InventoryIcon />, path: "/products" },
];

interface SidebarProps {
  mobileOpen?: boolean;
  handleDrawerToggle?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  mobileOpen,
  handleDrawerToggle,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const drawerContent = (
    <>
      <BrandBox>
        <Logo>M</Logo>
        <BrandTypography variant="h6">MyProduct</BrandTypography>
      </BrandBox>

      <StyledDivider />

      <StyledList>
        {menuItems.map((item) => {
          const isActive =
            item.path === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(item.path);

          return (
            <StyledListItemButton
              key={item.text}
              active={isActive}
              onClick={() => {
                navigate(item.path);
                if (handleDrawerToggle) handleDrawerToggle();
              }}
            >
              <StyledListItemIcon active={isActive}>
                {item.icon}
              </StyledListItemIcon>
              <ListItemText
                disableTypography
                primary={
                  <Typography
                    sx={{
                      fontWeight: isActive ? 600 : 400,
                      color: isActive ? "#6C63FF" : "#5A5A7A",
                      fontSize: "0.92rem",
                    }}
                  >
                    {item.text}
                  </Typography>
                }
              />
            </StyledListItemButton>
          );
        })}
      </StyledList>
    </>
  );

  return (
    <DrawerContainer>
      <StyledTemporaryDrawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
      >
        {drawerContent}
      </StyledTemporaryDrawer>

      <StyledPermanentDrawer variant="permanent" open>
        {drawerContent}
      </StyledPermanentDrawer>
    </DrawerContainer>
  );
};

export default Sidebar;
