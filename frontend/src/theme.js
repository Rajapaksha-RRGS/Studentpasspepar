import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "hsl(220, 85%, 57%)",
      light: "hsl(220, 85%, 67%)",
      dark: "hsl(220, 85%, 47%)",
    },
    secondary: {
      main: "hsl(280, 70%, 60%)",
      light: "hsl(280, 70%, 70%)",
      dark: "hsl(280, 70%, 50%)",
    },
    background: {
      default: "hsl(220, 20%, 10%)",
      paper: "hsl(220, 20%, 14%)",
    },
    text: {
      primary: "hsl(0, 0%, 95%)",
      secondary: "hsl(0, 0%, 70%)",
    },
    success: {
      main: "hsl(140, 65%, 50%)",
    },
    error: {
      main: "hsl(0, 70%, 60%)",
    },
  },
  typography: {
    fontFamily: [
      "Inter",
      "Poppins",
      "-apple-system",
      "BlinkMacSystemFont",
      "Segoe UI",
      "Roboto",
      "sans-serif",
    ].join(","),
    h1: {
      fontWeight: 800,
      letterSpacing: "-0.02em",
    },
    h2: {
      fontWeight: 700,
      letterSpacing: "-0.01em",
    },
    h3: {
      fontWeight: 700,
    },
    h4: {
      fontWeight: 600,
    },
    h5: {
      fontWeight: 600,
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
    borderRadius: 16,
  },
  shadows: [
    "none",
    "0 2px 8px rgba(0, 0, 0, 0.15)",
    "0 4px 12px rgba(0, 0, 0, 0.2)",
    "0 8px 24px rgba(0, 0, 0, 0.25)",
    "0 12px 32px rgba(0, 0, 0, 0.3)",
    "0 16px 48px rgba(0, 0, 0, 0.35)",
    "0 20px 64px rgba(0, 0, 0, 0.4)",
    "0 24px 80px rgba(0, 0, 0, 0.45)",
    ...Array(17).fill("0 24px 80px rgba(0, 0, 0, 0.45)"),
  ],
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          background:
            "linear-gradient(135deg, hsl(220, 85%, 57%) 0%, hsl(280, 70%, 60%) 100%)",
          backdropFilter: "blur(20px)",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: "10px 24px",
          fontWeight: 600,
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3)",
          },
        },
        contained: {
          background:
            "linear-gradient(135deg, hsl(220, 85%, 57%) 0%, hsl(280, 70%, 60%) 100%)",
          "&:hover": {
            background:
              "linear-gradient(135deg, hsl(220, 85%, 67%) 0%, hsl(280, 70%, 70%) 100%)",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          background:
            "linear-gradient(135deg, hsl(220, 20%, 16%) 0%, hsl(220, 20%, 14%) 100%)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:hover": {
            transform: "translateY(-8px)",
            boxShadow: "0 20px 48px rgba(0, 0, 0, 0.4)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 12,
            transition: "all 0.3s ease",
            "&:hover": {
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "hsl(220, 85%, 57%)",
              },
            },
            "&.Mui-focused": {
              "& .MuiOutlinedInput-notchedOutline": {
                borderWidth: 2,
                borderColor: "hsl(220, 85%, 57%)",
              },
            },
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
  },
});

export default theme;
