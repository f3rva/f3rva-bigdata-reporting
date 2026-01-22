# GEMINI - Big Data Reporting AI Chat Interface

## 1. Project Overview

This project is a modern, responsive, and robust React-based front-end application designed to serve as a user interface for AI-powered chat queries against a large-scale custom database. The application provides an intuitive chat interface for users to interact with an AI, which in turn queries the database through a dedicated API.

The primary focus of this application is on the user experience, providing a seamless and efficient way to query and visualize data through a conversational AI.

## 2. Tech Stack

*   **Framework:** React 18+ (with Hooks)
*   **Language:** TypeScript
*   **Build Tool:** Vite
*   **State Management:** Zustand (or Redux Toolkit)
*   **Routing:** React Router
*   **API Communication:** Axios or `fetch` API
*   **UI Components:** Material-UI (MUI) or a similar component library for a consistent and modern look and feel.
*   **Styling:** Styled-components or CSS Modules
*   **Testing:** Jest, React Testing Library, Vitest
*   **Linting:** ESLint
*   **Formatting:** Prettier

## 3. Project Structure

The project follows a standard feature-based folder structure to keep the codebase organized and scalable.

```
/src
|-- /api
|   |-- api.ts
|   |-- types.ts
|-- /components
|   |-- /common
|   |   |-- Button.tsx
|   |   |-- Input.tsx
|   |-- /layout
|   |   |-- Header.tsx
|   |   |-- Footer.tsx
|   |-- /chat
|       |-- ChatWindow.tsx
|       |-- Message.tsx
|       |-- MessageInput.tsx
|-- /features
|   |-- /chat
|       |-- Chat.tsx
|-- /hooks
|   |-- useApi.ts
|   |-- useAuth.ts
|-- /pages
|   |-- HomePage.tsx
|   |-- ChatPage.tsx
|-- /store
|   |-- chatStore.ts
|   |-- userStore.ts
|-- /styles
|   |-- global.css
|   |-- theme.ts
|-- /utils
|   |-- formatters.ts
|-- App.tsx
|-- main.tsx
|--vite-env.d.ts
```

## 4. Getting Started

### Prerequisites

*   Node.js (v18.x or later)
*   `npm` or `yarn`

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-repo/f3rva-bigdata-reporting.git
    cd f3rva-bigdata-reporting
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```

### Running the Application

To start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## 5. Key Features

*   **Chat Interface:** A real-time, interactive chat interface for users to communicate with the AI.
*   **User Authentication:** Secure login/logout functionality.
*   **Query History:** Ability to view and reuse previous queries.
*   **Responsive Design:** A fully responsive layout that works on all screen sizes.
*   **Data Visualization:** (Optional) Components for visualizing query results (e.g., charts, tables).

## 6. Component Library

The application will use a component-based architecture. Reusable components will be located in the `/src/components` directory. We will leverage a library like Material-UI for pre-built components to ensure a consistent and high-quality UI.

## 7. State Management

For managing global application state, we will use **Zustand**. It's a small, fast, and scalable state-management solution that uses a simplified flux-like pattern. For more complex scenarios, Redux Toolkit might be considered.

State will be organized into "stores" based on domain (e.g., `chatStore`, `userStore`).

## 8. API Interaction

All communication with the backend API will be handled through a dedicated API layer in `/src/api`. This will abstract away the complexities of HTTP requests and provide a clean interface for the rest of the application. We will use `axios` for its robustness and features like request/response interception.

## 9. Styling

We will use **Styled-components** for component-level styling, allowing for a tight coupling between components and their styles. A global theme will be defined in `/src/styles/theme.ts` to ensure consistency in colors, typography, and spacing.

## 10. Testing

The project will have a comprehensive test suite to ensure code quality and prevent regressions.

*   **Unit Tests:** Jest/Vitest will be used for testing individual functions and components.
*   **Integration Tests:** React Testing Library will be used to test how components work together.

To run the tests:

```bash
npm test
```

## 11. Linting and Formatting

*   **ESLint:** To enforce a consistent coding style and catch common errors. The configuration will be in `.eslintrc.cjs`.
*   **Prettier:** For automatic code formatting. The configuration will be in `.prettierrc`.

A pre-commit hook will be set up to automatically run the linter and formatter before any code is committed.

## 12. Deployment

The application is configured for deployment on modern static hosting platforms like Vercel, Netlify, or AWS S3/CloudFront.

To create a production build:

```bash
npm run build
```

This will generate a `/dist` directory with the optimized and minified production assets.

## 13. Contributing

Please read `CONTRIBUTING.md` for details on our code of conduct, and the process for submitting pull requests to us.
