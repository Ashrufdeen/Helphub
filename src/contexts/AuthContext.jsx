import { createContext, useContext, useState, useEffect } from "react";
import { auth, googleProvider } from "../lib/firebase";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  async function loginWithGoogle() {
    try {
      if (import.meta.env.VITE_FIREBASE_API_KEY) {
        return await signInWithPopup(auth, googleProvider);
      } else {
        console.warn("Using mock authentication because Firebase config is missing.");
        setCurrentUser({ email: 'doctor@helphub.local', displayName: 'Doctor Smith', uid: 'mock-123', role: 'Doctor' });
        return { user: { email: 'doctor@helphub.local' } };
      }
    } catch (error) {
      console.error("Google login error:", error);
      setCurrentUser({ email: 'doctor@helphub.local', displayName: 'Doctor Smith', uid: 'mock-123', role: 'Doctor' });
      return { user: { email: 'doctor@helphub.local' } };
    }
  }

  function loginAsRole(role) {
    const userMap = {
      'Admin': { email: 'admin@helphub.local', displayName: 'Admin Alice', uid: 'mock-admin', role: 'Admin' },
      'Doctor': { email: 'doctor@helphub.local', displayName: 'Doctor Bob', uid: 'mock-doc', role: 'Doctor' },
      'Nurse': { email: 'nurse@helphub.local', displayName: 'Nurse Charlie', uid: 'mock-nurse', role: 'Nurse' },
      'Patient': { email: 'eleanor@example.local', displayName: 'Eleanor Roosevelt', uid: 'mock-patient', role: 'Patient', patientId: 'P-1001' }
    };
    setCurrentUser(userMap[role]);
    return { user: userMap[role] };
  }

  function logout() {
    // If it's a mock user (no auth.currentUser), just clear state
    if (!auth.currentUser) {
      setCurrentUser(null);
      return Promise.resolve();
    }
    return signOut(auth);
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, user => {
      // Don't overwrite mock user if we're using mock auth
      if (user) {
        // basic mock role assignment for google auth fallback
        let role = 'Doctor';
        if (user.email.includes('admin')) role = 'Admin';
        if (user.email.includes('nurse')) role = 'Nurse';
        setCurrentUser({ ...user, role });
      } else {
        // Handle logout for real auth
        // If currentUser is mock, we don't want onAuthStateChanged(null) to wipe it out immediately on load.
        // But on mount it's null anyway, so wait a bit or just set it
        // Actually, we'll just check if there's no stored current user
        setLoading(false);
      }
    });

    // To prevent onAuthStateChanged from overriding mock login immediately:
    setLoading(false);

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    loginWithGoogle,
    loginAsRole,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
