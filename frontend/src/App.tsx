import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import RoadmapsPage from "./pages/RoadmapsPage";
import GenerateRoadmapPage from "./pages/GenerateRoadmapPage";
import RoadmapDetailPage from "./pages/RoadmapDetailPage";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route
            path="/roadmaps"
            element={
              <ProtectedRoute>
                <RoadmapsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/roadmaps/new"
            element={
              <ProtectedRoute>
                <GenerateRoadmapPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/roadmaps/:id"
            element={
              <ProtectedRoute>
                <RoadmapDetailPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
