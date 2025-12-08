import { User, SortConfig, FilterConfig } from '../../models';

/**
 * UserTable Component Props
 * 
 * Comprehensive interface for table configuration, data handling, and user interactions
 */
export interface UserTableProps {
  /** Array of users to display in the table */
  users: User[];
  
  /** Loading state indicator */
  isLoading?: boolean;
  
  /** Error state message */
  error?: string | null;
  
  /** Current sort configuration */
  sortConfig?: SortConfig;
  
  /** Current filter configuration */
  filterConfig?: FilterConfig;
  
  /** Callback when sort is changed */
  onSortChange?: (config: SortConfig) => void;
  
  /** Callback when filter is changed */
  onFilterChange?: (config: FilterConfig) => void;
  
  /** Callback when search term is updated */
  onSearchChange?: (searchTerm: string) => void;
  
  /** Callback when "Add Key" action is triggered */
  onAddKey?: (user: User) => void;
  
  /** Callback when "Edit Key" action is triggered */
  onEditKey?: (user: User) => void;
  
  /** Callback when "Revoke Key" action is triggered */
  onRevokeKey?: (user: User) => void;
  
  /** Callback when "Delete Key" action is triggered */
  onDeleteKey?: (user: User) => void;
  
  /** Callback when "Delete User" action is triggered */
  onDeleteUser?: (user: User) => void;
  
  /** Enable/disable responsive behavior */
  responsive?: boolean;
  
  /** Custom empty state message */
  emptyStateMessage?: string;
  
  /** Show/hide search input */
  showSearch?: boolean;
  
  /** Debounce delay for search input (ms) */
  searchDebounceMs?: number;
}
