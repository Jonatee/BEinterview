import { NavLink, Route, Routes } from "react-router-dom";
import AllNewsPage from "./pages/AllNewsPage";
import NewsDetailPage from "./pages/NewsDetailPage";
import NewsByTagPage from "./pages/NewsByTagPage";
import AdminPage from "./pages/AdminPage";
import StatisticsPage from "./pages/StatisticsPage";

function App() {
  return (
    <div className="container py-4">
      <header className="mb-4">
        <h1 className="mb-3">News App</h1>
        <nav className="nav nav-pills gap-2">
          <NavLink to="/" className="nav-link">
            All News
          </NavLink>
          <NavLink to="/admin" className="nav-link">
            Admin
          </NavLink>
          <NavLink to="/statistics" className="nav-link">
            View Statistics
          </NavLink>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<AllNewsPage />} />
        <Route path="/news/:sourceType/:id" element={<NewsDetailPage />} />
        <Route path="/tags/:tagName" element={<NewsByTagPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/statistics" element={<StatisticsPage />} />
      </Routes>
    </div>
  );
}

export default App;
