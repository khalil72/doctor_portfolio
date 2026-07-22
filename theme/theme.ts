import { createTheme } from "@mui/material/styles";

// Token system:
// Ink (near-black)  #0A0A0A  -- primary text, hero background
// Paper (near-white) #FAFAFA -- page background
// Line (hairline)    #E4E4E4 -- borders/dividers
// Steel (mid gray)   #6B6B6B -- secondary text
// Charcoal           #1A1A1A -- secondary surfaces

const theme = createTheme({
  palette: {
    mode: "light",
    common: { black: "#0A0A0A", white: "#FAFAFA" },
    primary: { main: "#0A0A0A", contrastText: "#FAFAFA" },
    secondary: { main: "#6B6B6B" },
    background: { default: "#FAFAFA", paper: "#FFFFFF" },
    text: { primary: "#0A0A0A", secondary: "#6B6B6B" },
    divider: "#E4E4E4",
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
    h1: { fontFamily: "'Fraunces', serif", fontWeight: 500, letterSpacing: "-0.02em" },
    h2: { fontFamily: "'Fraunces', serif", fontWeight: 500, letterSpacing: "-0.02em" },
    h3: { fontFamily: "'Fraunces', serif", fontWeight: 500 },
    h4: { fontFamily: "'Fraunces', serif", fontWeight: 500 },
    button: { textTransform: "none", fontWeight: 600, letterSpacing: "0.02em" },
  },
  shape: { borderRadius: 2 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 999, padding: "10px 24px" },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 6, fontFamily: "'IBM Plex Mono', monospace" },
      },
    },
  },
});

export default theme;
