import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import { AppNavbar } from './Navbar/appnav';
import { HomePage } from './HomePage/HomePage';
import { Login } from './Login/login';
import { Register } from './RegisterPage/register';
import { StudentProfile } from './Profile/StudentProfile';
import ApplyForm from './Peges/ApplyForm';
import PrintPage from './Peges/PrintPage';
import ProtectedRoute from './Compnent/compnent';
import { AdminLogin } from './Login/AdminLogin';
import { AdminProfile } from './Profile/AdminProfile';
import StudentList from './Peges/Studentlist';
import { ResetPassword } from './Login/RestPassword';

// 👇 Wrapper to control layout/navbar
function AppWrapper() {
  const location = useLocation();
  const hideNavbarRoutes = ['/apply', '/print', '/student-profile', '/admin-profile', '/student-list'];

  // ✅ Use startsWith for flexible route match
  const hideNavbar = hideNavbarRoutes.some(route => location.pathname.startsWith(route));

  return (
    <>
      {!hideNavbar && <AppNavbar />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register/>} />
        <Route path="/student-profile" element={<StudentProfile />} />
        <Route path="/admin-profile" element={<AdminProfile />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/student-list" element={<StudentList />} />
        <Route path="/reset-password" element={<ResetPassword/>} />
        {/* <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/register-test" element={<Registertest />} /> */}
        <Route
          path="/apply"
          element={
            <ProtectedRoute>
              <ApplyForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/print"
          element={
            <ProtectedRoute>
              <PrintPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppWrapper />
    </BrowserRouter>
  );
}

export default App;
