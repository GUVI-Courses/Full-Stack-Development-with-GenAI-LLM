import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import MovieDetail from "./pages/MovieDetail";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/movie/:id"
        element={<MovieDetail />}
      />

      <Route
        path="*"
        element={
          <h1 style={{ textAlign: "center" }}>
            404 - Page Not Found
          </h1>
        }
      />
    </Routes>
  );
}

export default App;