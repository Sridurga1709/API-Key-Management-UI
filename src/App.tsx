import { CssBaseline, ThemeProvider, createTheme, Container, Typography, Box } from '@mui/material';
import UserTable from './components/UserTable';
import { User } from './models';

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

// Sample data for testing TASK-B001
const sampleUsers: User[] = [
  {
    id: '1',
    username: 'john_doe',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
    apiKey: {
      id: 'key-1',
      userId: '1',
      permissions: ['READ', 'WRITE'],
      expiryDate: new Date('2025-03-15'),
      status: 'active',
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-15'),
    },
  },
  {
    id: '2',
    username: 'jane_smith',
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-02-10'),
    apiKey: {
      id: 'key-2',
      userId: '2',
      permissions: ['READ', 'WRITE', 'DELETE', 'ADMIN'],
      expiryDate: new Date('2025-01-10'),
      status: 'expiring-soon',
      createdAt: new Date('2024-02-10'),
      updatedAt: new Date('2024-02-10'),
    },
  },
  {
    id: '3',
    username: 'bob_wilson',
    createdAt: new Date('2024-03-20'),
    updatedAt: new Date('2024-03-20'),
    apiKey: {
      id: 'key-3',
      userId: '3',
      permissions: ['READ'],
      expiryDate: new Date('2024-06-01'),
      status: 'expired',
      createdAt: new Date('2024-03-20'),
      updatedAt: new Date('2024-03-20'),
    },
  },
  {
    id: '4',
    username: 'alice_jones',
    createdAt: new Date('2024-04-05'),
    updatedAt: new Date('2024-04-05'),
    // User without an API key
  },
  {
    id: '5',
    username: 'charlie_brown',
    createdAt: new Date('2024-05-12'),
    updatedAt: new Date('2024-05-12'),
    apiKey: {
      id: 'key-5',
      userId: '5',
      permissions: ['READ', 'WRITE', 'DELETE'],
      expiryDate: new Date('2025-05-12'),
      status: 'active',
      createdAt: new Date('2024-05-12'),
      updatedAt: new Date('2024-05-12'),
    },
  },
];

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="xl">
        <Box sx={{ my: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom>
            API Key Management UI
          </Typography>
          <Typography variant="body1" color="text.secondary" gutterBottom>
            TASK-B001: UserTable Component with Responsive Layout
          </Typography>
          
          <Box sx={{ mt: 4 }}>
            <UserTable users={sampleUsers} />
          </Box>
        </Box>
      </Container>
    </ThemeProvider>
  );
}

export default App;
