import { useEffect, useState } from "react";
import { getProfile } from "../api/auth";

export default function ProtectedRoute({ children }: any) {
  const [isAllowed, setAllowed] = useState<boolean | null>(null);

  useEffect(() => {
    getProfile()
      .then(() => setAllowed(true))
      .catch(() => {
        setAllowed(false);
        window.location.href = "/login";
      });
  }, []);

  if (isAllowed === null) return <p>Checking authentication...</p>;

  return isAllowed ? children : null;
}
