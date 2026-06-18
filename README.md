# WriteSpace Landing Page & User Registration

A modern, responsive, and secure public landing page for guest users to view the latest blog posts, learn about WriteSpace, and easily register or log in. Includes a robust user registration feature with client-side validation, error handling, and secure routing.

---

## Features

- **Public Landing Page**: Responsive, accessible, and engaging landing page for all users.
- **Latest Blog Posts**: Displays up to three latest blog posts from localStorage, with graceful handling of empty or error states.
- **Calls to Action**: Prominent "Register" and "Log In" buttons route to dedicated pages.
- **User Registration**: Secure, client-side validated registration form with error handling.
- **User Login**: Secure login form with validation and routing.
- **Protected Routes**: Guest users are redirected to the landing page if accessing protected content.
- **Accessibility**: All UI elements meet WCAG 2.1 AA standards.
- **Responsive Design**: Looks great on all devices and browsers.
- **Security**: No sensitive data exposed in client code or logs; secure routing and localStorage access.

---

## Project Structure

```
src/
  components/
    Navbar.jsx             # Adaptive navigation bar
    HeroSection.jsx        # Hero section introducing WriteSpace
    FeaturesOverview.jsx   # Showcase of WriteSpace features
    LatestPosts.jsx        # Latest blog posts (from localStorage)
    Footer.jsx             # Responsive footer
  pages/
    LandingPage.jsx        # Main landing page
    RegisterPage.jsx       # User registration form
    LoginPage.jsx          # User login form
  routes/
    ProtectedRoute.jsx     # Route guard for protected content
  utils/
    auth.js                # Authentication utilities
    localStorage.js        # Safe localStorage access helpers
  App.jsx                  # Main app component with routing
tailwind.config.js         # Tailwind CSS configuration
README.md                  # Project documentation
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-org/writespace-landing.git
   cd writespace-landing
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in your browser:**
   Visit [http://localhost:5173](http://localhost:5173) (or the port shown in your terminal).

---

## Usage

- **Landing Page**: View the latest blog posts, features, and calls to action.
- **Register**: Create a new account with client-side validation.
- **Log In**: Access your account (demo protected route: `/dashboard`).
- **Protected Routes**: Try visiting `/dashboard` as a guest to see redirection in action.

---

## Blog Posts Demo Data

Blog posts are stored in `localStorage` under the key `ws_blog_posts` as an array. To add demo posts:

1. Open your browser's dev tools console.
2. Paste and run:

   ```js
   localStorage.setItem('ws_blog_posts', JSON.stringify([
     {
       id: 1,
       title: "Welcome to WriteSpace",
       content: "This is your first post on WriteSpace! Start writing and sharing your thoughts.",
       author: "Admin",
       date: new Date().toISOString()
     },
     {
       id: 2,
       title: "Getting Started",
       content: "Learn how to use WriteSpace to create, edit, and publish your blog posts.",
       author: "Admin",
       date: new Date(Date.now() - 86400000).toISOString()
     }
   ]));
   ```

---

## Security & Privacy

- No sensitive data is ever logged or exposed in client code.
- All localStorage access is wrapped in try/catch for safety.
- Passwords are stored in localStorage **only for demo purposes**. In production, always use a secure backend and never store passwords on the client.

---

## Accessibility

- All UI components are keyboard accessible and screen reader friendly.
- Meets [WCAG 2.1 AA](https://www.w3.org/WAI/standards-guidelines/wcag/) standards.

---

## Customization

- **Styling**: Uses [Tailwind CSS](https://tailwindcss.com/) for rapid, consistent, and responsive design.
- **Routing**: Uses [React Router](https://reactrouter.com/) for secure, declarative routing.
- **Testing**: Ready for [Jest](https://jestjs.io/) and [React Testing Library](https://testing-library.com/).

---

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run preview` — Preview production build
- `npm run lint` — Lint code with ESLint
- `npm run format` — Format code with Prettier
- `npm test` — Run tests

---

## Contributing

1. Fork the repo
2. Create your feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a pull request

---

## License

[MIT](LICENSE)

---

## Acknowledgements

- [React](https://reactjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vitejs.dev/)
- [React Router](https://reactrouter.com/)
- [HeroIcons](https://heroicons.com/) (for SVG icons)