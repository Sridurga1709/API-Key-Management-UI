import { CssBaseline, ThemeProvider, createTheme, Container, Typography, Box } from '@mui/material';

// Temporary theme - will be replaced by THEME-SYSTEM foundation component
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="lg">
        <Box sx={{ my: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom>
            API Key Management UI
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Core Components Setup Complete - TASK-A001
          </Typography>
          <Typography variant="body2" sx={{ mt: 2 }} color="text.secondary">
            Components ready: UserTable, DrawerForms, ConfirmationDialogs
          </Typography>
        </Box>
      </Container>
    </ThemeProvider>
  );
}

export default App;
