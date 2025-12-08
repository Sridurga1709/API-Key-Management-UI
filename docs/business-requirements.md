# Business & Functional Requirements

## 1. Purpose
This document defines the business and functional requirements for a production-ready, theme-adaptable React component that enables internal admin teams to efficiently manage user API keys. The component is intended for publication as a public npm package and is designed to be secure, developer-friendly, and easily integrated into existing admin dashboards.

## 2. Scope
- **In-Scope:**  
    - User and API key CRUD operations (create, read, update, delete)
    - MUI-based responsive UI with theme adaptability
    - TypeScript definitions and comprehensive prop documentation
    - Unit test coverage for core business logic
    - Support for single active key per user model
    - Client-side operations for <100 users
    - Error handling with UI feedback (Snackbar)
    - Search/filter functionality for user table
- **Out-of-Scope:**  
    - Authentication implementation (assumes pre-authenticated context)
    - Real-time updates via WebSockets
    - Mobile-native versions (React Native)
    - Legacy browser support (no IE11)
    - Built-in analytics/telemetry

## 3. Stakeholders
- **Primary:** Internal System Administrators
- **Secondary:** Frontend Developers (package consumers)

## 4. Key Use Cases

### Use Case UC-001: User & API Key List Management
**Description:** Admin views, sorts, and filters users and their API key metadata in a responsive table.
**Actors:** Internal System Administrator
**Preconditions:** Admin is authenticated; API returns user/key data.
**Main Flow:**
```mermaid
flowchart TD
    A[Admin opens API Key Management UI] --> B[System loads user/key list]
    B --> C[Admin filters/sorts/searches users]
    C --> D[System updates table view]
    D --> E[Admin selects user row]
    E --> F[Contextual actions shown]
    classDef user fill:#DFF,stroke:#00F;
    classDef system fill:#FFD,stroke:#F90;
    class A,E user;
    class B,C,D,F system;
```
**Alternate Flows:**
  - No users found: Show empty state message
  - API error: Show error Snackbar

### Use Case UC-002: API Key Lifecycle Operations
**Description:** Admin creates, edits, revokes, or deletes API keys for users via a unified drawer interface.
**Actors:** Internal System Administrator
**Preconditions:** User exists; admin has permission.
**Main Flow:**
```mermaid
flowchart TD
    A[Admin selects user] --> B[Clicks 'Add/Edit Key']
    B --> C[Drawer opens with form]
    C --> D[Admin selects permissions, expiry]
    D --> E[Submits form]
    E --> F[System validates input]
    F --> G[Key created/updated, value shown once]
    G --> H[Admin copies key]
    H --> I[Drawer closes, table updates]
    classDef user fill:#DFF,stroke:#00F;
    classDef system fill:#FFD,stroke:#F90;
    class A,B,D,E,H user;
    class C,F,G,I system;
```
**Alternate Flows:**
  - Validation error: Show inline error
  - API error: Show error Snackbar
  - Key already exists: Hide 'Add Key' action

### Use Case UC-003: User Creation Workflow
**Description:** Admin adds a new user before assigning API keys.
**Actors:** Internal System Administrator
**Preconditions:** Admin has permission.
**Main Flow:**
```mermaid
flowchart TD
    A[Admin clicks 'Add User'] --> B[Drawer opens with form]
    B --> C[Admin enters username]
    C --> D[System validates uniqueness]
    D --> E[User created, table updates]
    classDef user fill:#DFF,stroke:#00F;
    classDef system fill:#FFD,stroke:#F90;
    class A,C user;
    class B,D,E system;
```
**Alternate Flows:**
  - Username not unique: Show error
  - API error: Show error Snackbar

### Use Case UC-004: Deletion & Revocation
**Description:** Admin securely deletes users or revokes API keys with confirmation dialogs.
**Actors:** Internal System Administrator
**Preconditions:** User/key exists; admin has permission.
**Main Flow:**
```mermaid
flowchart TD
    A[Admin selects user/key] --> B[Clicks 'Delete/Revoke']
    B --> C[Confirmation dialog shown]
    C --> D[Admin confirms]
    D --> E[System performs delete/revoke]
    E --> F[Table updates]
    classDef user fill:#DFF,stroke:#00F;
    classDef system fill:#FFD,stroke:#F90;
    class A,B,D user;
    class C,E,F system;
```
**Alternate Flows:**
  - Admin cancels: No action
  - API error: Show error Snackbar

### Use Case UC-005: Theme Adaptability & Integration
**Description:** Developer integrates and customizes the component’s look and feel for the host app.
**Actors:** Frontend Developer
**Preconditions:** Host app uses MUI/TypeScript; component installed.
**Main Flow:**
  1. Developer installs package
  2. Imports and configures component props
  3. Applies theme overrides or uses default
  4. Verifies UI matches host app style
**Alternate Flows:**
  - Theme conflict: Uses CSS custom properties for override

### Use Case UC-006: Error Handling & Feedback
**Description:** System provides user-friendly error messages and developer feedback on API failures or validation issues.
**Actors:** Internal System Administrator, Frontend Developer
**Preconditions:** Error or failure occurs
**Main Flow:**
  1. System detects error (API, validation, empty state)
  2. Shows Snackbar or inline error
  3. Logs error to console for developer
**Alternate Flows:**
  - API unreachable: Show graceful degradation message

### Use Case UC-007: Search/Filter Users
**Description:** Admin searches or filters users in the table to quickly locate records.
**Actors:** Internal System Administrator
**Preconditions:** User list loaded
**Main Flow:**
  1. Admin enters search/filter criteria
  2. System updates table view in real time
**Alternate Flows:**
  - No matches: Show empty state

## 5. Functional Requirements
1. **FR-001:** Display a responsive, sortable, and filterable user/key table (UC-001, UC-007)
2. **FR-002:** Show real-time status indicators and permission chips in the table (UC-001)
3. **FR-003:** Provide contextual actions per user/key row (UC-001, UC-002, UC-004)
4. **FR-004:** Support client-side search/filter for <100 users (UC-007)
5. **FR-005:** Unified drawer for API key create/edit with permission multi-select and expiry picker (UC-002)
6. **FR-006:** Show generated API key inline, copy-to-clipboard, and security warning (UC-002)
7. **FR-007:** Validate form input: no past dates, at least one permission, unique username (UC-002, UC-003)
8. **FR-008:** Drawer-based user creation with uniqueness validation (UC-003)
9. **FR-009:** Secure deletion/revocation flows with confirmation dialogs (UC-004)
10. **FR-010:** Theme adaptability via CSS custom properties and className props (UC-005)
11. **FR-011:** Error handling with MUI Snackbar and console logging (UC-006)
12. **FR-012:** Accessibility: full keyboard navigation, screen reader support (all UCs)
13. **FR-013:** TypeScript type safety for all public APIs (UC-005)
14. **FR-014:** Bundle size <150KB minified (NFR)

## 6. Acceptance Criteria
**FR-001 / UC-001, UC-007:**
  - AC1: Table displays all users and key metadata responsively
  - AC2: Sorting and filtering work for all columns
  - AC3: Search updates table in real time
  - AC4: Empty state shown if no users/matches

**FR-002 / UC-001:**
  - AC1: Status indicators (active, expired, expiring soon) are visible
  - AC2: Permission chips show correct scopes with tooltips

**FR-003 / UC-001, UC-002, UC-004:**
  - AC1: Only valid actions are shown per row
  - AC2: Actions trigger correct flows

**FR-004 / UC-007:**
  - AC1: Search/filter is case-insensitive and debounced
  - AC2: Table updates instantly for <100 users

**FR-005 / UC-002:**
  - AC1: Drawer opens for create/edit
  - AC2: Permission multi-select and expiry picker work
  - AC3: Defaults to 90-day expiry

**FR-006 / UC-002:**
  - AC1: Key value shown only once after creation
  - AC2: Copy-to-clipboard works
  - AC3: Security warning is visible

**FR-007 / UC-002, UC-003:**
  - AC1: Past dates and empty permissions are blocked
  - AC2: Username uniqueness enforced

**FR-008 / UC-003:**
  - AC1: Drawer opens for user creation
  - AC2: Table updates on success

**FR-009 / UC-004:**
  - AC1: Confirmation dialog shown before delete/revoke
  - AC2: Table updates after action

**FR-010 / UC-005:**
  - AC1: Component supports theme overrides and className props
  - AC2: CSS custom properties are documented

**FR-011 / UC-006:**
  - AC1: All API/validation errors show Snackbar or inline error
  - AC2: Errors logged to console for developer

**FR-012 / all UCs:**
  - AC1: All flows are keyboard accessible
  - AC2: Screen reader labels present

**FR-013 / UC-005:**
  - AC1: No `any` types in public API
  - AC2: TypeScript definitions are complete

**FR-014 / NFR:**
  - AC1: Bundle size verified <150KB minified

## 7. Non-Functional Requirements
- **Performance:** Bundle size <150KB minified; table updates in <200ms for <100 users
- **Security:** Key values never persist after initial display; confirmation dialogs for destructive actions
- **Reliability:** Handles API errors gracefully; no critical bugs in production for 90 days post-launch
- **Accessibility:** WCAG 2.1 AA compliance; full keyboard navigation
- **Browser Support:** Modern evergreen browsers (no IE11)

## 8. Data Models & Entities
```mermaid
classDiagram
  class User {
    +String id
    +String username
    +APIKey key
  }
  class APIKey {
    +String id
    +String value
    +String[] permissions
    +Date expiry
    +String status
  }
  User "1" --> "0..1" APIKey : has
```

## 9. Business Rules & Constraints
- Only one active API key per user (MVP)
- Expiry date defaults to 90 days from creation
- Permission selection required for key creation
- Username must be unique
- No destructive action without confirmation

## 10. Assumptions & Dependencies
- Assumes pre-authenticated context (auth handled by parent app)
- Backend API available at `localhost:4000`
- MUI and TypeScript as peer dependencies
- Host app provides design tokens for theme testing

## 11. Glossary
- **API Key:** Secret credential for authenticating API requests
- **Permission:** Scope or access right assigned to an API key
- **Drawer:** Side panel UI for forms/actions
- **Snackbar:** Temporary message bar for feedback

## 12. Open Questions
- None at this time; all requirements traceable to use cases and vision
