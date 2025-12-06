import { createContext, useContext, useEffect, useState } from 'react';
import { supabase, authHelpers, userProfileHelpers } from '../lib/supabase';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check active session
    const checkUser = async () => {
      const { user: currentUser } = await authHelpers.getCurrentUser();
      setUser(currentUser);

      if (currentUser) {
        const { data: profileData } = await userProfileHelpers.getProfile(currentUser.id);
        setProfile(profileData);
      }

      setLoading(false);
    };

    checkUser();

    // Listen for auth changes
    const { data: authListener } = authHelpers.onAuthStateChange(async (event, session) => {
      setUser(session?.user ?? null);

      if (session?.user) {
        const { data: profileData } = await userProfileHelpers.getProfile(session.user.id);
        setProfile(profileData);
      } else {
        setProfile(null);
      }

      setLoading(false);
    });

    return () => {
      authListener?.subscription?.unsubscribe();
    };
  }, []);

  const signUp = async (email, password, fullName) => {
    const { data, error } = await authHelpers.signUp(email, password, {
      full_name: fullName
    });
    return { data, error };
  };

  const signIn = async (email, password) => {
    const { data, error } = await authHelpers.signIn(email, password);
    return { data, error };
  };

  const signOut = async () => {
    const { error } = await authHelpers.signOut();
    if (!error) {
      setUser(null);
      setProfile(null);
    }
    return { error };
  };

  const updateProfile = async (updates) => {
    if (!user) return { error: new Error('No user logged in') };

    const { data, error } = await userProfileHelpers.updateProfile(user.id, updates);

    if (!error && data) {
      setProfile(data);
    }

    return { data, error };
  };

  const value = {
    user,
    profile,
    loading,
    signUp,
    signIn,
    signOut,
    updateProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
