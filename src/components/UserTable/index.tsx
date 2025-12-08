import React, { useState, useMemo, useCallback } from 'react';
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
  TextField,
  InputAdornment,
  TableSortLabel,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import BlockIcon from '@mui/icons-material/Block';
import PersonRemoveIcon from '@mui/icons-material/PersonRemove';
import { UserTableProps } from './types';
import { KeyStatus, User } from '../../models';

/**
 * Action button interface
 */
interface ActionButtonProps {
  user: User;
  onAddKey?: (user: User) => void;
  onEditKey?: (user: User) => void;
  onRevokeKey?: (user: User) => void;
  onDeleteKey?: (user: User) => void;
  onDeleteUser?: (user: User) => void;
  isMobile?: boolean;
}

/**
 * Contextual action buttons component
 */
const ActionButtons: React.FC<ActionButtonProps> = ({
  user,
  onAddKey,
  onEditKey,
  onRevokeKey,
  onDeleteKey,
  onDeleteUser,
  isMobile = false,
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleAction = (action: () => void) => {
    action();
    handleClose();
  };

  // Determine available actions based on user API key status
  const getActions = () => {
    const actions = [];

    if (!user.apiKey) {
      // User without API key
      actions.push({
        label: 'Add Key',
        icon: <AddIcon />,
        onClick: () => onAddKey?.(user),
        color: 'primary' as const,
      });
    } else {
      // User with API key
      const { status } = user.apiKey;
      
      if (status === 'active') {
        // Active key: Edit Key, Revoke Key
        actions.push({
          label: 'Edit Key',
          icon: <EditIcon />,
          onClick: () => onEditKey?.(user),
          color: 'primary' as const,
        });
        actions.push({
          label: 'Revoke Key',
          icon: <BlockIcon />,
          onClick: () => onRevokeKey?.(user),
          color: 'warning' as const,
        });
      } else if (status === 'expired' || status === 'revoked') {
        // Expired or revoked key: Add Key, Delete Key
        actions.push({
          label: 'Add Key',
          icon: <AddIcon />,
          onClick: () => onAddKey?.(user),
          color: 'primary' as const,
        });
        actions.push({
          label: 'Delete Key',
          icon: <DeleteIcon />,
          onClick: () => onDeleteKey?.(user),
          color: 'error' as const,
        });
      } else if (status === 'expiring-soon') {
        // Expiring soon: Edit Key, Revoke Key (same as active)
        actions.push({
          label: 'Edit Key',
          icon: <EditIcon />,
          onClick: () => onEditKey?.(user),
          color: 'primary' as const,
        });
        actions.push({
          label: 'Revoke Key',
          icon: <BlockIcon />,
          onClick: () => onRevokeKey?.(user),
          color: 'warning' as const,
        });
      }
    }

    // Always include Delete User action
    actions.push({
      label: 'Delete User',
      icon: <PersonRemoveIcon />,
      onClick: () => onDeleteUser?.(user),
      color: 'error' as const,
    });

    return actions;
  };

  const actions = getActions();

  if (isMobile) {
    // Mobile: Show dropdown menu
    return (
      <>
        <IconButton
          onClick={handleClick}
          size="small"
          aria-label="user actions"
          aria-controls={open ? 'user-actions-menu' : undefined}
          aria-haspopup="true"
          aria-expanded={open ? 'true' : undefined}
        >
          <MoreVertIcon />
        </IconButton>
        <Menu
          id="user-actions-menu"
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          MenuListProps={{
            'aria-labelledby': 'user-actions-button',
          }}
          PaperProps={{
            sx: { minWidth: 150 },
          }}
        >
          {actions.map((action, index) => (
            <MenuItem
              key={index}
              onClick={() => handleAction(action.onClick)}
              sx={{
                color: action.color === 'error' ? 'error.main' : 
                       action.color === 'warning' ? 'warning.main' : 'inherit',
              }}
            >
              <ListItemIcon
                sx={{
                  color: 'inherit',
                }}
              >
                {action.icon}
              </ListItemIcon>
              <ListItemText>{action.label}</ListItemText>
            </MenuItem>
          ))}
        </Menu>
      </>
    );
  }

  // Desktop: Show inline buttons (max 2 to fit in column)
  const primaryActions = actions.slice(0, 2);
  const remainingActions = actions.slice(2);

  return (
    <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
      {primaryActions.map((action, index) => (
        <Tooltip key={index} title={action.label} arrow>
          <IconButton
            size="small"
            onClick={action.onClick}
            sx={{
              color: action.color === 'error' ? 'error.main' : 
                     action.color === 'warning' ? 'warning.main' : 'primary.main',
            }}
          >
            {action.icon}
          </IconButton>
        </Tooltip>
      ))}
      
      {remainingActions.length > 0 && (
        <>
          <Tooltip title="More actions" arrow>
            <IconButton
              onClick={handleClick}
              size="small"
              aria-label="more actions"
            >
              <MoreVertIcon />
            </IconButton>
          </Tooltip>
          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            PaperProps={{
              sx: { minWidth: 150 },
            }}
          >
            {remainingActions.map((action, index) => (
              <MenuItem
                key={index}
                onClick={() => handleAction(action.onClick)}
                sx={{
                  color: action.color === 'error' ? 'error.main' : 
                         action.color === 'warning' ? 'warning.main' : 'inherit',
                }}
              >
                <ListItemIcon sx={{ color: 'inherit' }}>
                  {action.icon}
                </ListItemIcon>
                <ListItemText>{action.label}</ListItemText>
              </MenuItem>
            ))}
          </Menu>
        </>
      )}
    </Box>
  );
};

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
  showSearch = true,
  searchDebounceMs = 300,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));

  // Local state for sorting and filtering
  const [sortField, setSortField] = useState<'username' | 'keyStatus' | 'expiry'>('username');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');

  // Runtime validation
  React.useEffect(() => {
    if (!Array.isArray(users)) {
      console.error('UserTable: users prop must be an array');
    }
    if (searchDebounceMs < 0) {
      console.error('UserTable: searchDebounceMs must be a positive number');
    }
  }, [users, searchDebounceMs]);

  // Debounce search term
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
      if (_onSearchChange) {
        _onSearchChange(searchTerm);
      }
    }, searchDebounceMs);

    return () => clearTimeout(timer);
  }, [searchTerm, searchDebounceMs, _onSearchChange]);

  // Handle sort change
  const handleSortChange = useCallback((field: 'username' | 'keyStatus' | 'expiry') => {
    const newDirection = sortField === field && sortDirection === 'asc' ? 'desc' : 'asc';
    setSortField(field);
    setSortDirection(newDirection);
    
    if (_onSortChange) {
      _onSortChange({ field, direction: newDirection });
    }
  }, [sortField, sortDirection, _onSortChange]);

  // Filter and sort users
  const processedUsers = useMemo(() => {
    let filtered = [...users];

    // Apply search filter
    if (debouncedSearchTerm) {
      const searchLower = debouncedSearchTerm.toLowerCase();
      filtered = filtered.filter((user) => {
        // Search in username
        if (user.username.toLowerCase().includes(searchLower)) {
          return true;
        }
        // Search in status
        if (user.apiKey && getStatusLabel(user.apiKey.status).toLowerCase().includes(searchLower)) {
          return true;
        }
        // Search in permissions
        if (user.apiKey && user.apiKey.permissions.some(p => p.toLowerCase().includes(searchLower))) {
          return true;
        }
        return false;
      });
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let comparison = 0;

      switch (sortField) {
        case 'username':
          comparison = a.username.localeCompare(b.username);
          break;
        case 'keyStatus':
          {
            const aStatus = a.apiKey?.status || 'zzz'; // Sort users without keys to the end
            const bStatus = b.apiKey?.status || 'zzz';
            comparison = aStatus.localeCompare(bStatus);
          }
          break;
        case 'expiry':
          {
            const aExpiry = a.apiKey?.expiryDate ? new Date(a.apiKey.expiryDate).getTime() : 0;
            const bExpiry = b.apiKey?.expiryDate ? new Date(b.apiKey.expiryDate).getTime() : 0;
            comparison = aExpiry - bExpiry;
          }
          break;
      }

      return sortDirection === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [users, debouncedSearchTerm, sortField, sortDirection]);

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

  // Empty state - no users at all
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

  // No results after filtering
  const noResults = processedUsers.length === 0;

  return (
    <Box sx={{ width: '100%', overflow: 'hidden' }}>
      {/* Search Bar */}
      {showSearch && (
        <Box sx={{ p: 2, pb: 0 }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Search users, status, or permissions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ maxWidth: isMobile ? '100%' : 400 }}
          />
        </Box>
      )}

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
                  cursor: 'pointer',
                }}
              >
                <TableSortLabel
                  active={sortField === 'username'}
                  direction={sortField === 'username' ? sortDirection : 'asc'}
                  onClick={() => handleSortChange('username')}
                >
                  Username
                </TableSortLabel>
              </TableCell>
              {!isMobile && (
                <TableCell
                  sx={{
                    fontWeight: 'bold',
                    backgroundColor: theme.palette.background.paper,
                    minWidth: 120,
                    cursor: 'pointer',
                  }}
                >
                  <TableSortLabel
                    active={sortField === 'keyStatus'}
                    direction={sortField === 'keyStatus' ? sortDirection : 'asc'}
                    onClick={() => handleSortChange('keyStatus')}
                  >
                    Key Status
                  </TableSortLabel>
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
                    cursor: 'pointer',
                  }}
                >
                  <TableSortLabel
                    active={sortField === 'expiry'}
                    direction={sortField === 'expiry' ? sortDirection : 'asc'}
                    onClick={() => handleSortChange('expiry')}
                  >
                    Expiry
                  </TableSortLabel>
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
            {noResults ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                  <Typography variant="body1" color="text.secondary">
                    No results found for "{debouncedSearchTerm}"
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              processedUsers.map((user) => (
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

                {/* Actions Column */}
                <TableCell>
                  <ActionButtons
                    user={user}
                    onAddKey={_onAddKey}
                    onEditKey={_onEditKey}
                    onRevokeKey={_onRevokeKey}
                    onDeleteKey={_onDeleteKey}
                    onDeleteUser={_onDeleteUser}
                    isMobile={isMobile}
                  />
                </TableCell>
              </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default UserTable;
export type { UserTableProps } from './types';
