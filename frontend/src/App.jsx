import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import LandingPage from './pages/LandingPage';
import LoadingScreen from './components/LoadingScreen';
import Cursor from './components/Cursor';


// Admin imports
import { AuthProvider } from './admin/hooks/useAuth';
import AdminLayout from './admin/layouts/AdminLayout';
import Login from './admin/pages/Login';
import Dashboard from './admin/pages/Dashboard';
import ManageEnquiries from './admin/pages/ManageEnquiries';
import ManageGallery from './admin/pages/ManageGallery';
import ManageServices from './admin/pages/ManageServices';
import ManageTestimonials from './admin/pages/ManageTestimonials';
import ManageEvents from './admin/pages/ManageEvents';
import Settings from './admin/pages/Settings';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const location = useLocation();

  return (
    <AuthProvider>
        <div className="app-container">
          <Cursor />
          <ToastContainer theme="dark" position="top-right" />
          
          <AnimatePresence mode="wait">
            {isLoading ? (
              <LoadingScreen key="loading" onComplete={() => setIsLoading(false)} />
            ) : (
              <Routes location={location} key={location.pathname}>
                {/* Public Website Routes */}
                <Route path="/" element={<LandingPage />} />
                
                {/* Admin Routes */}
                <Route path="/admin/login" element={<Login />} />
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<Dashboard />} />
                  <Route path="events" element={<ManageEvents />} />
                  <Route path="gallery" element={<ManageGallery />} />
                  <Route path="services" element={<ManageServices />} />
                  <Route path="testimonials" element={<ManageTestimonials />} />
                  <Route path="enquiries" element={<ManageEnquiries />} />
                  <Route path="settings" element={<Settings />} />
                </Route>
              </Routes>
            )}
          </AnimatePresence>
        </div>
    </AuthProvider>
  );
}

export default App;
