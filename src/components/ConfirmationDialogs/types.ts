import { User, APIKey } from '../../models';

/**
 * Confirmation dialog operation types
 */
export type ConfirmationOperation = 'delete-user' | 'revoke-key' | 'delete-key' | 'none';

/**
 * ConfirmationDialogs Component Props
 * 
 * Interface for destructive operations with consequence messaging and safeguards
 */
export interface ConfirmationDialogsProps {
  /** Current operation being confirmed */
  operation: ConfirmationOperation;
  
  /** User context for the operation */
  user?: User;
  
  /** API key context for key-specific operations */
  apiKey?: APIKey;
  
  /** Dialog open state */
  open: boolean;
  
  /** Callback when dialog should close */
  onClose: () => void;
  
  /** Callback when user confirms the operation */
  onConfirm: () => Promise<void>;
  
  /** Loading state during operation execution */
  isExecuting?: boolean;
  
  /** Error message if operation fails */
  executionError?: string | null;
  
  /** Custom warning message */
  customWarning?: string;
  
  /** Require double confirmation for critical operations */
  requireDoubleConfirmation?: boolean;
  
  /** Show detailed consequences */
  showConsequences?: boolean;
  
  /** Enable/disable dialog animations */
  enableAnimations?: boolean;
  
  /** Custom confirm button text */
  confirmButtonText?: string;
  
  /** Custom cancel button text */
  cancelButtonText?: string;
  
  /** Callback when operation completes successfully */
  onSuccess?: () => void;
}
