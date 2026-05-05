import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Avatar,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LogoutIcon from "@mui/icons-material/LogoutRounded";
import { styled } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";
import { SIDEBAR_WIDTH } from "./Sidebar";
import { useAppDispatch, useAppSelector } from "../../utils/stores/hooks.ts";
import { logout } from "../../utils/stores/authSlice.ts";

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  width: `calc(100% - ${SIDEBAR_WIDTH}px)`,
  marginLeft: `${SIDEBAR_WIDTH}px`,
  background: "#FFFFFF",
  backdropFilter: "blur(16px)",
  borderBottom: "1px solid #EBEBF5",
  boxShadow: "0 1px 8px #F0F0F5",
  [theme.breakpoints.down("md")]: {
    width: "100%",
    marginLeft: 0,
  },
}));

const CustomBox = styled(Box)({
  alignItems: "center",
  display: "flex",
  minHeight: "88px",
});

const StyledToolbar = styled(Toolbar)({
  justifyContent: "space-between",
  minHeight: "88px",
});

const TitleTypography = styled(Typography)({
  fontWeight: 700,
  letterSpacing: "-0.4px",
  color: "#1A1A2E",
});

const MenuButton = styled(IconButton)(({ theme }) => ({
  marginRight: theme.spacing(2),
  color: "#3D3D4E",
  "&:hover": {
    backgroundColor: "#F4F4F6",
  },
  [theme.breakpoints.up("md")]: {
    display: "none",
  },
}));

/* ── Profile / Logout area ── */

const ProfileWrapper = styled(Box)({
  position: "relative",
  display: "flex",
  alignItems: "center",
});

const ProfileButton = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  cursor: "pointer",
  padding: "6px 12px",
  borderRadius: "12px",
  transition: "background-color 0.2s ease",
  "&:hover": {
    backgroundColor: "#F2F1FF",
  },
});

const ProfileName = styled(Typography)({
  fontWeight: 600,
  fontSize: "0.88rem",
  color: "#1A1A2E",
  whiteSpace: "nowrap",
});

const ProfileAvatar = styled(Avatar)({
  width: 34,
  height: 34,
  border: "2px solid #D3D0FF",
});

const LogoutDropdown = styled(Box)({
  position: "absolute",
  top: "calc(100% + 6px)",
  right: 0,
  minWidth: 150,
  background: "#fff",
  borderRadius: "10px",
  boxShadow: "0 8px 24px #E0E0EB",
  border: "1px solid #EBEBF5",
  padding: "4px",
  zIndex: 10,
  opacity: 0,
  visibility: "hidden",
  transform: "translateY(-4px)",
  transition: "all 0.2s ease",
});

const LogoutItem = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  padding: "10px 14px",
  borderRadius: "8px",
  cursor: "pointer",
  transition: "all 0.2s ease",
  color: "#5A5A7A",
  fontSize: "0.88rem",
  fontWeight: 500,
  "&:hover": {
    backgroundColor: "#FFF2F2",
    color: "#FF6B6B",
    "& .logout-icon": {
      color: "#FF6B6B",
    },
  },
});

interface NavbarProps {
  title?: string;
  handleDrawerToggle?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ title = "", handleDrawerToggle }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const handleProfileClick = () => {
    if (isMobile) {
      setDropdownOpen((prev) => !prev);
    }
  };

  const closeDropdown = () => setDropdownOpen(false);

  return (
    <StyledAppBar position="fixed" elevation={0}>
      <StyledToolbar>
        <CustomBox>
          <MenuButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
          >
            <MenuIcon />
          </MenuButton>
          <TitleTypography variant="h6">{title}</TitleTypography>
        </CustomBox>
        <ProfileWrapper
          onMouseEnter={() => !isMobile && setDropdownOpen(true)}
          onMouseLeave={() => !isMobile && setDropdownOpen(false)}
        >
          <ProfileButton onClick={handleProfileClick}>
            {user && (
              <>
                <ProfileName>
                  {user.firstName} {user.lastName}
                </ProfileName>
                <ProfileAvatar src={user.image} alt={user.firstName} />
              </>
            )}
          </ProfileButton>
          <LogoutDropdown
            sx={
              dropdownOpen
                ? {
                    opacity: 1,
                    visibility: "visible",
                    transform: "translateY(0)",
                  }
                : undefined
            }
          >
            <LogoutItem onClick={handleLogout}>
              <LogoutIcon className="logout-icon" sx={{ fontSize: 20 }} />
              <span>Logout</span>
            </LogoutItem>
          </LogoutDropdown>
        </ProfileWrapper>
        {isMobile && dropdownOpen && (
          <Box
            onClick={closeDropdown}
            sx={{
              position: "fixed",
              inset: 0,
              zIndex: -1,
            }}
          />
        )}
      </StyledToolbar>
    </StyledAppBar>
  );
};

export default Navbar;
