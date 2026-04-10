import AuthPage from "./components/AuthPage";

import Dashboard from "./components/dashboard";
import ForgotPassword from "./pages/ForgotPassword";
import FamilyMemberProfile from "./components/FamilyMemberProfile";
import SummaryPage from "./components/Summary";
import Doctors from "./components/Doctors";
import DoctorProfile from "./components/DoctorsProfile";
import Services from "./components/Services";
import BookService from "./components/BookService";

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

        <Route path="/services" element={<Services />}/>
       {/* <Route path="/book/:id" element={<BookService />} /> */}
     
<Route
  path="/book/:id"
  element={
    <ProtectedRoute>
      <BookService />
    </ProtectedRoute>
  }
/>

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

         <Route
          path="/doctors"
          element={
            <ProtectedRoute>
              <Doctors />
            </ProtectedRoute>
          }
        />
         <Route
          path="/doctor/:id"
          element={
            <ProtectedRoute>
              <DoctorProfile />
            </ProtectedRoute>
          }
        />


      </Routes>


    </BrowserRouter>
  );
}

export default App;

