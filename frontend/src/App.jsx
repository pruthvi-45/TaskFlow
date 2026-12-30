
import { useEffect, useState } from "react";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { getCurrentUser } from "./services/api";

function App() {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [showRegister, setShowRegister] = useState(false);

  useEffect(() => {
    const checkLogin = async () => {
      const token = localStorage.getItem("taskflow_token");

      if (!token) {
        setCheckingAuth(false);
        return;
      }

      try {
        const response = await getCurrentUser();
        setUser(response.data.user);
      } catch (error) {
        localStorage.removeItem("taskflow_token");
        setUser(null);
      } finally {
        setCheckingAuth(false);
      }
    };

    checkLogin();

    const handleUnauthorized = () => {
      localStorage.removeItem("taskflow_token");
      setUser(null);
    };

    window.addEventListener(
      "taskflow:unauthorized",
      handleUnauthorized
    );

    return () => {
      window.removeEventListener(
        "taskflow:unauthorized",
        handleUnauthorized
      );
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("taskflow_token");
    setUser(null);
    setShowRegister(false);
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        Checking login...
      </div>
    );
  }

  if (user) {
    return (
      <Dashboard
        user={user}
        onLogout={handleLogout}
        onUserUpdate={setUser}
      />
    );
  }

  if (showRegister) {
    return (
      <Register
        onRegister={setUser}
        onShowLogin={() => setShowRegister(false)}
      />
    );
  }

  return (
    <Login
      onLogin={setUser}
      onShowRegister={() => setShowRegister(true)}
    />
  );
}

export default App;
