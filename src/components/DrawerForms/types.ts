import { User, APIKey, CreateUserFormData, APIKeyFormData } from '../../models';

/**
 * Drawer mode types
 */
export type DrawerMode = 'create-user' | 'add-key' | 'edit-key' | 'closed';

/**
 * DrawerForms Component Props
 * 
 * Unified interface for user creation/editing and API key management forms
 */
export interface DrawerFormsProps {
  /** Current drawer mode */
  mode: DrawerMode;
  
  /** User context for key operations (required for add-key and edit-key modes) */
  user?: User;
  
  /** Callback when drawer should close */
  onClose: () => void;
  
  /** Callback when user creation form is submitted */
  onCreateUser?: (data: CreateUserFormData) => Promise<void>;
  
  /** Callback when API key is added */
  onAddKey?: (userId: string, data: APIKeyFormData) => Promise<APIKey>;
  
  /** Callback when API key is edited */
  onEditKey?: (keyId: string, data: APIKeyFormData) => Promise<void>;
  
  /** Loading state for form submission */
  isSubmitting?: boolean;
  
  /** Error message for form submission */
  submissionError?: string | null;
  
  /** Validation errors for form fields */
  validationErrors?: Record<string, string>;
  
  /** Default expiry days for new keys */
  defaultExpiryDays?: number;
  
  /** Available permissions for selection */
  availablePermissions?: string[];
  
  /** Custom drawer width */
  drawerWidth?: number | string;
  
  /** Enable/disable form animations */
  enableAnimations?: boolean;
  
  /** Callback when form validation occurs */
  onValidate?: (isValid: boolean) => void;
}
