import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Connect from './components/Connect/Connect';
import Login from './components/Login/Login';
import Dashboard from './components/Dashboard/Dashboard';
import PengurusDashboard from './components/PengurusDashboard/PengurusDashboard';
import { AuthProvider, useAuth } from './context/AuthContext';

function ProtectedRoute({ children, requiredUserType }) {
  const { userType } = useAuth();

  if (userType !== requiredUserType) {
    // Redirect them to the login page, but save the current location they were
    // trying to go to. This is a common pattern in web apps.
    return <Navigate to="/login" replace />;
  }

  return children;
}


function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="App">
          <Routes>
            <Route path="/" element={<Navigate to="/connect" />} />
            <Route path="/connect" element={<Connect />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route
              path="/pengurus-dashboard"
              element={
                <ProtectedRoute requiredUserType="pengurus">
                  <PengurusDashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;