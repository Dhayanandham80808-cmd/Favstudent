# Favourite Student List

React + React Router + useContext demo app.

## Setup

```bash
npm install
npm run dev
```

Open the printed localhost URL. Vite dev server la hot reload work aagum.

## Structure

```
src/
  context/StudentContext.jsx   -> global favourites state (createContext + useState)
  data/students.js             -> static array of student objects
  components/StudentCard.jsx   -> reusable card with Add/Remove button
  pages/StudentList.jsx        -> all students, "Add to Favourite" button
  pages/Favourites.jsx         -> favourites only, "Remove" button + empty state
  App.jsx                      -> routes + nav links
  main.jsx                     -> BrowserRouter wraps App
```

## Build for deployment (e.g. GitHub Pages)

```bash
npm run build
```
Output goes to `dist/`. Push `dist/` contents to your `gh-pages` branch, or use
the `gh-pages` npm package to automate it.
