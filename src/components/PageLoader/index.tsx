import React from "react";
import { Box, CircularProgress, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";

const LoaderContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  paddingTop: theme.spacing(10),
  paddingBottom: theme.spacing(10),
  gap: theme.spacing(2),
}));

const StyledProgress = styled(CircularProgress)({
  color: "#6C63FF",
});

const MessageText = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
}));

interface PageLoaderProps {
  message?: string;
}

const PageLoader: React.FC<PageLoaderProps> = ({ message = "Loading..." }) => {
  return (
    <LoaderContainer>
      <StyledProgress size={44} />
      <MessageText variant="body2">{message}</MessageText>
    </LoaderContainer>
  );
};

export default PageLoader;
