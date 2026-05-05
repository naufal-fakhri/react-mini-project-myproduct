import React from "react";
import { Box, Typography, Paper } from "@mui/material";
import { styled } from "@mui/material/styles";
import WavingHandRoundedIcon from "@mui/icons-material/WavingHandRounded";
import { useAppSelector } from "../../utils/stores/hooks.ts";

const WelcomeCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  marginBottom: theme.spacing(4),
  border: "1px solid #EAE8FF",
  borderRadius: "16px",
  position: "relative",
  overflow: "hidden",
  width: "fit-content",
}));

const HeaderWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1.5),
  marginBottom: theme.spacing(1),
  position: "relative",
}));

const WelcomeText = styled(Typography)({
  fontWeight: 700,
});

const HomePage: React.FC = () => {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <Box>
      <WelcomeCard elevation={0}>
        <HeaderWrapper>
          <WavingHandRoundedIcon sx={{ fontSize: 32, color: "#FFB347" }} />
          <WelcomeText variant="h4">
            Welcome, {user?.firstName} {user?.lastName}!
          </WelcomeText>
        </HeaderWrapper>
      </WelcomeCard>
    </Box>
  );
};

export default HomePage;
