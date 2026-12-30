
import { useEffect, useState } from "react";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import { getCurrentUser } from "./services/api";

function App() {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    // Handle expired or invalid login tokens
    const handleUnauthorized = () => {
      localStorage.removeItem("taskflow_token");
      setUser(null);
    };

    window.addEventListener(
      "taskflow:unauthorized",
      handleUnauthorized
    );

    // Check whether the user is already logged in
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

    // Clean up the event listener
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
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Checking login...
      </div>
    );
  }

  return user ? (
    <Dashboard user={user} onLogout={handleLogout} />
  ) : (
    <Login onLogin={setUser} />
  );
}

export default App;
