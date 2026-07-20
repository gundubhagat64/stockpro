import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCurrentUser } from "../api/authApi";

function ProtectedRoute({ children }) {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    const checkUser = async () => {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
    };

    checkUser();
  }, []);

  if (user === undefined) {
    return <h2 className="text-center mt-10">Loading...</h2>;
  }

  return user ? children : <Navigate to="/login" replace />;
}

export default ProtectedRoute;