import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import './styles/globals.css';
import './App.css';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/auth/LoginPage';
import SignupPage from './pages/auth/SignupPage';
import StudentDashboard from './pages/student/StudentDashboard';
import StudentProfile from './pages/student/StudentProfile';
import ApplyForIntershipPage from './pages/student/ApplyForIntershipPage';
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import CollegeLoginPage from './pages/auth/CollegeLoginPage';
import CollegeDashboard from './pages/college/CollegeDashboard';
import NotFoundPage from './pages/shared/NotFoundPage';
import DepartmentsCollege from './pages/college/CollegeDepartments';
import CollegeStudents from './pages/college/CollegeStudents';
import CollegeTeachers from './pages/college/CollegeTeachers';

function PrivateRoute({ children }) {
  const { isAuthenticated, user, token } = useAuth();

  if (!user && !token) {
    return <Navigate to="/login" replace />;
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/college-login" element={<CollegeLoginPage />} />

      <Route path='/college-students' element={
        <PrivateRoute>
          <CollegeStudents />
        </PrivateRoute>
      }> 
      </Route>

      <Route path='/college-departments' element={
        <PrivateRoute>
          <DepartmentsCollege />
        </PrivateRoute>
      }> 
      </Route>
      <Route path='/college-teachers' element={
        <PrivateRoute>
          <CollegeTeachers />
        </PrivateRoute>
      }> 
      </Route>
      <Route
        path="/student-dashboard"
        element={
          <PrivateRoute>
            <StudentDashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/student-profile"
        element={
          <PrivateRoute>
            <StudentProfile />
          </PrivateRoute>
        }
      />
      <Route
        path="/apply-internship"
        element={
          <PrivateRoute>
            <ApplyForIntershipPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/teacher-dashboard"
        element={
          <PrivateRoute>
            <TeacherDashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin-dashboard"
        element={
          <PrivateRoute>
            <AdminDashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/college-dashboard"
        element={
          <PrivateRoute>
            <CollegeDashboard />
          </PrivateRoute>
        }
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
