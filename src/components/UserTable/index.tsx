import React from 'react';
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Tooltip,
  Typography,
  useTheme,
  useMediaQuery,
  CircularProgress,
  Alert,
} from '@mui/material';
import { UserTableProps } from './types';
import { KeyStatus } from '../../models';

/**
 * Get status color based on key status
 */
const getStatusColor = (status: KeyStatus): 'success' | 'error' | 'warning' | 'default' => {
  switch (status) {
    case 'active':
      return 'success';
    case 'expired':
    case 'revoked':
      return 'error';
    case 'expiring-soon':
      return 'warning';
    default:
      return 'default';
  }
};

/**
 * Get status label text
 */
const getStatusLabel = (status: KeyStatus): string => {
  switch (status) {
    case 'active':
      return 'Active';
    case 'expired':
      return 'Expired';
    case 'expiring-soon':
      return 'Expiring Soon';
    case 'revoked':
      return 'Revoked';
    default:
      return 'Unknown';
  }
};

/**
 * Format date for display
 */
const formatDate = (date: Date): string => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * UserTable Component
 * 
 * Displays users and API key metadata with responsive layout,
 * sorting, filtering, and contextual actions.
 * 
 * @component
 * @example
 * <UserTable users={users} onAddKey={handleAddKey} />
 */
const UserTable: React.FC<UserTableProps> = ({
  users,
  isLoading = false,
  error = null,
  sortConfig: _sortConfig,
  filterConfig: _filterConfig,
  onSortChange: _onSortChange,
  onFilterChange: _onFilterChange,
  onSearchChange: _onSearchChange,
  onAddKey: _onAddKey,
  onEditKey: _onEditKey,
  onRevokeKey: _onRevokeKey,
  onDeleteKey: _onDeleteKey,
  onDeleteUser: _onDeleteUser,
  responsive = true,
  emptyStateMessage = 'No users found',
  showSearch: _showSearch = true,
  searchDebounceMs = 300,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));

  // Runtime validation
  React.useEffect(() => {
    if (!Array.isArray(users)) {
      console.error('UserTable: users prop must be an array');
    }
    if (searchDebounceMs < 0) {
      console.error('UserTable: searchDebounceMs must be a positive number');
    }
  }, [users, searchDebounceMs]);

  // Loading state
  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  // Error state
  if (error) {
    return (
      <Box sx={{ p: 2 }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  // Empty state
  if (!users || users.length === 0) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          p: 4,
          minHeight: 200,
        }}
      >
        <Typography variant="body1" color="text.secondary">
          {emptyStateMessage}
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%', overflow: 'hidden' }}>
      <TableContainer
        component={Paper}
        sx={{
          maxHeight: responsive ? (isMobile ? 'calc(100vh - 100px)' : 'calc(100vh - 150px)') : 'auto',
          overflowX: 'auto',
        }}
      >
        <Table
          stickyHeader
          sx={{
            minWidth: isMobile ? 300 : 650,
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell
                sx={{
                  fontWeight: 'bold',
                  backgroundColor: theme.palette.background.paper,
                  minWidth: isMobile ? 100 : 150,
                }}
              >
                Username
              </TableCell>
              {!isMobile && (
                <TableCell
                  sx={{
                    fontWeight: 'bold',
                    backgroundColor: theme.palette.background.paper,
                    minWidth: 120,
                  }}
                >
                  Key Status
                </TableCell>
              )}
              {!isTablet && (
                <TableCell
                  sx={{
                    fontWeight: 'bold',
                    backgroundColor: theme.palette.background.paper,
                    minWidth: 200,
                  }}
                >
                  Permissions
                </TableCell>
              )}
              {!isTablet && (
                <TableCell
                  sx={{
                    fontWeight: 'bold',
                    backgroundColor: theme.palette.background.paper,
                    minWidth: 120,
                  }}
                >
                  Expiry
                </TableCell>
              )}
              <TableCell
                sx={{
                  fontWeight: 'bold',
                  backgroundColor: theme.palette.background.paper,
                  minWidth: isMobile ? 80 : 100,
                }}
              >
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user) => (
              <TableRow
                key={user.id}
                sx={{
                  '&:last-child td, &:last-child th': { border: 0 },
                  '&:hover': {
                    backgroundColor: theme.palette.action.hover,
                  },
                }}
              >
                {/* Username Column */}
                <TableCell>
                  <Box>
                    <Typography variant="body2" fontWeight="medium">
                      {user.username}
                    </Typography>
                    {isMobile && user.apiKey && (
                      <Box sx={{ mt: 0.5 }}>
                        <Chip
                          label={getStatusLabel(user.apiKey.status)}
                          color={getStatusColor(user.apiKey.status)}
                          size="small"
                          sx={{ fontSize: '0.7rem', height: 20 }}
                        />
                      </Box>
                    )}
                  </Box>
                </TableCell>

                {/* Key Status Column - Hidden on mobile */}
                {!isMobile && (
                  <TableCell>
                    {user.apiKey ? (
                      <Tooltip title={`Status: ${getStatusLabel(user.apiKey.status)}`} arrow>
                        <Chip
                          label={getStatusLabel(user.apiKey.status)}
                          color={getStatusColor(user.apiKey.status)}
                          size="small"
                        />
                      </Tooltip>
                    ) : (
                      <Typography variant="body2" color="text.secondary">
                        No Key
                      </Typography>
                    )}
                  </TableCell>
                )}

                {/* Permissions Column - Hidden on mobile and tablet */}
                {!isTablet && (
                  <TableCell>
                    {user.apiKey && user.apiKey.permissions.length > 0 ? (
                      <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                        {user.apiKey.permissions.slice(0, 3).map((permission) => (
                          <Chip
                            key={permission}
                            label={permission}
                            size="small"
                            variant="outlined"
                            sx={{ fontSize: '0.75rem' }}
                          />
                        ))}
                        {user.apiKey.permissions.length > 3 && (
                          <Tooltip
                            title={user.apiKey.permissions.slice(3).join(', ')}
                            arrow
                          >
                            <Chip
                              label={`+${user.apiKey.permissions.length - 3}`}
                              size="small"
                              variant="outlined"
                              sx={{ fontSize: '0.75rem' }}
                            />
                          </Tooltip>
                        )}
                      </Box>
                    ) : (
                      <Typography variant="body2" color="text.secondary">
                        —
                      </Typography>
                    )}
                  </TableCell>
                )}

                {/* Expiry Column - Hidden on mobile and tablet */}
                {!isTablet && (
                  <TableCell>
                    {user.apiKey ? (
                      <Typography variant="body2">
                        {formatDate(user.apiKey.expiryDate)}
                      </Typography>
                    ) : (
                      <Typography variant="body2" color="text.secondary">
                        —
                      </Typography>
                    )}
                  </TableCell>
                )}

                {/* Actions Column - Placeholder for TASK-B003 */}
                <TableCell>
                  <Typography variant="body2" color="text.secondary">
                    Actions
                  </Typography>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default UserTable;
export type { UserTableProps } from './types';
