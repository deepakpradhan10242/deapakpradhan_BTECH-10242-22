import { BrowserRouter, Routes, Route } from "react-router-dom";
import AuthCard from "./auth/AuthCard";
import Kanban from "./pages/kanban";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AuthCard />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Kanban />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
