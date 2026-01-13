
import React, { useState, createContext, useContext } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import PetDetail from './pages/PetDetail';
import Messages from './pages/Messages';
import Profile from './pages/Profile';
import Favorites from './pages/Favorites';
import Login from './pages/Login';
import MyPosts from './pages/MyPosts';
import PostPet from './pages/PostPet';
import AdoptionForm from './pages/AdoptionForm';
import AdoptionReview from './pages/AdoptionReview';
import Navigation from './components/Navigation';

// Simple Context for Global State
// Simple Context for Global State
interface UserProfile {
  id: string;
  name: string;
  avatar_url?: string;
  role?: string;
  email?: string;
}

interface AppContextType {
  isLoggedIn: boolean;
  setLoggedIn: (val: boolean) => void;
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};

const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('isLoggedIn') === 'true';
  });
  const [user, setUser] = useState<UserProfile | null>(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [favorites, setFavorites] = useState<string[]>([]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]);
  };

  return (
    <AppContext.Provider value={{ isLoggedIn, setLoggedIn, user, setUser, favorites, toggleFavorite }}>
      {children}
    </AppContext.Provider>
  );
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const hideNavPaths = ['/login', '/post-pet', '/adoption-form', '/adoption-review'];
  const showNav = !hideNavPaths.some(path => location.pathname.startsWith(path));

  return (
    <div className="flex h-full min-h-screen w-full flex-col max-w-md mx-auto bg-background-light dark:bg-background-dark shadow-2xl relative">
      <main className="flex-1 overflow-y-auto no-scrollbar">
        {children}
      </main>
      {showNav && <Navigation />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pet/:id" element={<PetDetail />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/login" element={<Login />} />
            <Route path="/my-posts" element={<MyPosts />} />
            <Route path="/post-pet" element={<PostPet />} />
            <Route path="/adoption-form/:id" element={<AdoptionForm />} />
            <Route path="/adoption-review/:id" element={<AdoptionReview />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </Router>
    </AppProvider>
  );
};

export default App;
