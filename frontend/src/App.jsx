import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import LandingPage from './pages/LandingPage';
import CandidateSetupPage from './pages/CandidateSetupPage';
import InterviewPage from './pages/InterviewPage';
import DashboardPage from './pages/DashboardPage';

function ProtectedRoute({ children }) {
  const auth = localStorage.getItem('auth');
  if (!auth) {
    return <Navigate to="/login" replace />;
  }
  const candidate = localStorage.getItem('candidate');
  if (!candidate) {
    return <Navigate to="/setup" replace />;
  }
  return children;
}

function SetupRoute({ children }) {
  const auth = localStorage.getItem('auth');
  if (!auth) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/setup"
          element={
            <SetupRoute>
              <CandidateSetupPage />
            </SetupRoute>
          }
        />
        <Route
          path="/interview"
          element={
            <ProtectedRoute>
              <InterviewPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
