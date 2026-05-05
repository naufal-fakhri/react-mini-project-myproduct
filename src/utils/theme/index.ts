import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#6C63FF",
      light: "#9B94FF",
      dark: "#4A42CC",
    },
    secondary: {
      main: "#FF6584",
      light: "#FF8FA3",
      dark: "#CC5069",
    },
    background: {
      default: "#F5F4FF",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#1A1A2E",
      secondary: "#5A5A7A",
    },
    divider: "#EBEBF5",
    success: {
      main: "#00C9A7",
    },
    warning: {
      main: "#FFB347",
    },
    error: {
      main: "#FF6B6B",
    },
  },
  typography: {
    fontFamily: "'Inter', 'Roboto', sans-serif",
    h4: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 700,
    },
    h6: {
      fontWeight: 600,
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: "10px 24px",
        },
      },
      variants: [
        {
          props: { variant: "contained", color: "primary" },
          style: {
            background: "#6C63FF",
            boxShadow: "0 4px 20px #d6d3ff",
            "&:hover": {
              background: "#5A52E0",
              boxShadow: "0 6px 28px #D3D0FF",
            },
          },
        },
      ],
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 10,
            "& fieldset": {
              borderColor: "#D9D9DF",
            },
            "&:hover fieldset": {
              borderColor: "#6C63FF",
            },
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: "1px solid #F0F0F5",
        },
        head: {
          fontWeight: 700,
          color: "#FFFFFF",
          backgroundColor: "#6C63FF",
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          border: "none",
        },
      },
    },
  },
});

export default theme;
