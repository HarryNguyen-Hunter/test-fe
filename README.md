# Employee Directory Application

A responsive web application that fetches and displays a list of employees from the Random User Generator API. Built with React, TypeScript, and Tailwind CSS.

## 🚀 How to Run

1.  **Install Dependencies**:
    ```bash
    pnpm install
    # or
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    pnpm dev
    # or
    npm run dev
    ```

3.  **Open in Browser**:
    Navigate to `http://localhost:5140` (or the port shown in the terminal).

## 🏗 Architectural Decisions

### 1. Technology Choices
-   **Vite**: For fast build tooling and modern development experience.
-   **React & TypeScript**: As requested, using the latest React 19 version for robust, type-safe code.
-   **Tailwind CSS (v4)**: For rapid, utility-first styling that is easy to maintain and highly customizable. Used `@tailwindcss/vite` for seamless integration.
-   **Axios**: For simplified HTTP requests and better error handling compared to native `fetch`.
-   **React Intersection Observer**: For performant and declarative infinite scroll implementation on mobile.

### 2. Design Patterns
-   **Custom Hooks for Logic Separation**: 
    -   `usePaginatedEmployees`: Manages state and fetching for the Desktop pagination view.
    -   `useInfiniteEmployees`: Manages state, appending data, and "load more" logic for Mobile infinite scroll.
    -   This separation ensures that the distinct behavioral requirements (replace vs. append) are handled cleanly without complex conditional logic inside the components.
-   **Responsive Strategy**:
    -   Used a `useMediaQuery` hook implementation to conditionally render entirely different views (`DesktopDirectory` vs `MobileDirectory`) based on the viewport width (> 768px).
    -   This allows for distinct layout structures (Table vs Card List) that are best suited for each device type, rather than trying to force a single HTML structure to adapt strictly via CSS.
-   **Component Composition**:
    -   Small, focused components (`EmployeeCard`, `EmployeeTable`) to promote reusability and readability.
    -   Presentation (UI) is separated from Data Fetching (Hooks).

### 3. Trade-offs
-   **State Reset on Resize**: Switching between Desktop and Mobile views resets the state (page number/scroll position). This was chosen for simplicity and code cleanliness, assuming users rarely resize their browser window across breakpoints during active usage. A weird state could occur if trying to sync "Page 3" of desktop to "30 items loaded" on mobile.
-   **API Handling**: The Random User API is stateless. We use a constant `seed` to ensure data consistency across pages, but typically "Infinite Scroll" and "Pagination" logic might diverge if the API data changes in real-time. The seed mitigates this for the demo.

## 📱 Features
-   **Desktop**: Paginated table view with hover effects.
-   **Mobile**: Infinite scrolling card list.
-   **UX**: Skeleton/Loading states, Error handling, and graceful degradation.
