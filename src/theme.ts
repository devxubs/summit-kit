import { createTheme } from '@mui/material/styles';

const font = '"Google Sans Flex","Google Sans",system-ui,sans-serif';
export const theme = createTheme({
  palette: { primary: { main: '#1b1712' }, secondary: { main: '#ff5a1f' }, text: { primary: '#1b1712' } },
  typography: { fontFamily: font, button: { textTransform: 'none', fontWeight: 500 } },
  shape: { borderRadius: 12 },
  components: {
    MuiButtonBase: { defaultProps: { disableRipple: true } },
    MuiIconButton: { styleOverrides: { root: { color: 'inherit' } } },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none', color: 'inherit' } } },
    MuiSnackbarContent: {
      styleOverrides: {
        root: { background: '#1b1712', color: '#fff', borderRadius: 20, padding: '4px 18px', minWidth: 0, fontSize: 14, fontWeight: 500, boxShadow: 'none' },
        message: { padding: '6px 0' },
      },
    },
  },
});
