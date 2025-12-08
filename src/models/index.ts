/**
 * DATA-MODELS
 * 
 * Core type definitions for User and APIKey entities.
 * These interfaces are used across all components to ensure type safety.
 */

/**
 * Permission types for API keys
 */
export type Permission = 'READ' | 'WRITE' | 'DELETE' | 'ADMIN';

/**
 * API Key status types
 */
export type KeyStatus = 'active' | 'expired' | 'expiring-soon' | 'revoked';

/**
 * User interface
 * 
 * Represents a user in the system with optional API key association
 */
export interface User {
  /** Unique identifier for the user */
  id: string;
  
  /** Username (unique, alphanumeric with underscores/hyphens) */
  username: string;
  
  /** User creation timestamp */
  createdAt: Date;
  
  /** Last update timestamp */
  updatedAt: Date;
  
  /** Associated API key (optional - user may not have a key) */
  apiKey?: APIKey;
}

/**
 * API Key interface
 * 
 * Represents an API key with permissions and expiry information
 */
export interface APIKey {
  /** Unique identifier for the API key */
  id: string;
  
  /** The actual key value (only shown once after creation) */
  keyValue?: string;
  
  /** User ID this key belongs to */
  userId: string;
  
  /** Array of permissions assigned to this key */
  permissions: Permission[];
  
  /** Key expiry date */
  expiryDate: Date;
  
  /** Current status of the key */
  status: KeyStatus;
  
  /** Key creation timestamp */
  createdAt: Date;
  
  /** Last update timestamp */
  updatedAt: Date;
  
  /** Optional: Date when key was revoked */
  revokedAt?: Date;
}

/**
 * Form data for creating a new user
 */
export interface CreateUserFormData {
  username: string;
}

/**
 * Form data for creating/editing an API key
 */
export interface APIKeyFormData {
  permissions: Permission[];
  expiryDate: Date;
}

/**
 * Sort configuration for table
 */
export interface SortConfig {
  field: keyof User | 'keyStatus' | 'permissions' | 'expiry';
  direction: 'asc' | 'desc';
}

/**
 * Filter configuration for table
 */
export interface FilterConfig {
  searchTerm: string;
  status?: KeyStatus[];
  permissions?: Permission[];
}
