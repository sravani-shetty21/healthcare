import AuthPage from "./components/AuthPage";

import Dashboard from "./components/dashboard";
import ForgotPassword from "./pages/ForgotPassword";
import FamilyMemberProfile from "./components/FamilyMemberProfile";
import SummaryPage from "./components/Summary";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
//  Protected Route
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("access");
  return token ? children : <Navigate to="/auth" />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/auth" />} />
        <Route path="/auth" element={<AuthPage />} />
        
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* <Route path="/dashboard" element={<Dashboard />}
         /> */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
           <Route
          path="/family/:id"
          element={
            <ProtectedRoute>
              <FamilyMemberProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/summary"
          element={
            <ProtectedRoute>
              <SummaryPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

