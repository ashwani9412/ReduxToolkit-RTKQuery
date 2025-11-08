import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import UserListPage from "./pages/UserListPage";
import ProductListPage from "./pages/ProductListPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import LoginPage from "./pages/LoginPage";
import ProtectedRoute from "./route/ProtectedRoute";
import NotFoundPage from "./components/404NotFound";
import PublicRoute from "./route/PublicRoute";

function App() {
  return (
    <>
      <Router>
        <Routes>
          
          {/* Public Routes */}
          <Route element={<PublicRoute/>}>
            <Route path="/" element={<LoginPage />} />
          </Route>

          {/* All routes inside Layout */}
          <Route element={<ProtectedRoute />}>
            <Route path="*" element={<NotFoundPage />} /> 
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/users" element={<UserListPage />} />
            <Route path="/products" element={<ProductListPage />} />
            <Route
              path="/product/:id?/:type?"
              element={<ProductDetailsPage />}
            />
          </Route>
        </Routes>
      </Router>
      {/* <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}
    </>
  );
}

export default App;
