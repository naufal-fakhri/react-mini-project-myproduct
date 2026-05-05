import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
  CircularProgress,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useAppDispatch, useAppSelector } from "../../utils/stores/hooks.ts";
import { clearError, loginUser } from "../../utils/stores/authSlice.ts";

const LoginContainer = styled(Box)({
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#F5F5FA",
});

const LoginCard = styled(Paper)({
  width: 420,
  padding: "40px",
  backgroundColor: "#FFFFFF",
  border: "1px solid #E0E0E8",
  borderRadius: "20px",
  boxShadow: "0 4px 24px #F0F0F5",
});

const LogoContainer = styled(Box)({
  textAlign: "center",
  marginBottom: "32px",
});

const LogoBox = styled(Box)({
  width: 56,
  height: 56,
  borderRadius: "16px",
  backgroundColor: "#6C63FF",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: 800,
  fontSize: "1.4rem",
  color: "#fff",
  marginBottom: "16px",
  boxShadow: "0 4px 16px #DAD8FF",
});

const TitleText = styled(Typography)({
  fontWeight: 700,
  marginBottom: "4px",
  color: "#1A1A2E",
});

const SubtitleText = styled(Typography)({
  color: "#7A7A8E",
});

const ErrorAlert = styled(Alert)({
  marginBottom: "24px",
  borderRadius: "10px",
  backgroundColor: "#FFF2F2",
  color: "#E53935",
  border: "1px solid #FFD6D6",
});

const LoginButton = styled(Button)({
  paddingTop: "12px",
  paddingBottom: "12px",
  fontSize: "1rem",
  backgroundColor: "#6C63FF",
  "&:hover": {
    backgroundColor: "#5B52E0",
  },
});

const LoginPage: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user, loading, error } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (user) {
      navigate("/", { replace: true });
    }
  }, [user, navigate]);

  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(loginUser({ username, password }));
  };

  return (
    <LoginContainer>
      <LoginCard elevation={0}>
        <LogoContainer>
          <LogoBox>M</LogoBox>
          <TitleText variant="h5">Welcome</TitleText>
          <SubtitleText variant="body2">
            Sign in to continue to MyProduct
          </SubtitleText>
        </LogoContainer>

        {error && <ErrorAlert severity="error">{error}</ErrorAlert>}

        <form onSubmit={handleSubmit}>
          <TextField
            id="input-username"
            fullWidth
            label="Username"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            sx={{ mb: 2.5 }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <PersonOutlineRoundedIcon sx={{ color: "#9E9EB0" }} />
                  </InputAdornment>
                ),
              },
            }}
          />
          <TextField
            id="input-password"
            fullWidth
            label="Password"
            placeholder="Password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            sx={{ mb: 3 }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlinedIcon sx={{ color: "#9E9EB0" }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      sx={{ color: "#9E9EB0" }}
                    >
                      {showPassword ? (
                        <VisibilityOffIcon />
                      ) : (
                        <VisibilityIcon />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
          <LoginButton
            id="btn-login"
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            disabled={loading || !username || !password}
          >
            {loading ? (
              <CircularProgress size={24} sx={{ color: "#fff" }} />
            ) : (
              "Sign In"
            )}
          </LoginButton>
        </form>
      </LoginCard>
    </LoginContainer>
  );
};

export default LoginPage;
