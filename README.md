# ReactJS Custom Hooks — useFetch

A React application demonstrating a reusable custom hook named `useFetch` for fetching data from an API.

## Assignment requirements covered

- Custom hook is named `useFetch`.
- It accepts a URL parameter.
- It fetches data using JavaScript's built-in `fetch()` function.
- It returns:
  - `data`: the data received from the API.
  - `loading`: a boolean indicating whether the request is in progress.
  - `error`: the error object if the request fails.
- The UI displays loading, error, and successful data states.

## API used

This project uses the JSONPlaceholder demo endpoint:

`https://jsonplaceholder.typicode.com/posts`

The page displays the first nine posts returned by the API.

## Brief design and development overview

1. **Reusable logic:** API-fetching code is placed in `src/hooks/useFetch.js`, separate from the page component.
2. **State management:** `useState` stores the response data, loading status, and error.
3. **Side effects:** `useEffect` starts the request when the URL changes.
4. **Error handling:** The hook checks `response.ok` and catches network or HTTP errors.
5. **Cleanup:** `AbortController` cancels an old request if the URL changes or the component unmounts.
6. **User interface:** The page shows a loading spinner, an error message, or a responsive grid of posts depending on the hook's returned values.

## Project structure

```text
ReactJS_Custom_Hooks_UseFetch/
├── index.html
├── package.json
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    └── hooks/
        └── useFetch.js
```

## Run the project in VS Code

1. Extract the ZIP file.
2. Open the `ReactJS_Custom_Hooks_UseFetch` folder in VS Code.
3. Open a terminal in the project folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Test the production build

Run:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

Open the preview URL printed in the terminal.

## Custom hook usage

```jsx
import useFetch from './hooks/useFetch.js';

function Posts() {
  const { data, loading, error } = useFetch(
    'https://jsonplaceholder.typicode.com/posts'
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}
```

## Important note

An internet connection is required because the application fetches live demo data from JSONPlaceholder. The API is for testing and learning; it does not store changes made by this application.
