import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ServiceSearch from './pages/ServiceSearch';
import BookingForm from './pages/BookingForm';
import Bookings from './pages/Bookings';
import Feedback from './pages/Feedback';
import Profile from './pages/Profile';
import ManageUsers from './pages/ManageUsers';
import ManageServices from './pages/ManageServices';
import Revenue from './pages/Revenue';
import SystemSettings from './pages/SystemSettings';
import ManageBookings from './pages/ManageBookings';
import ProProfile from './pages/ProProfile';
import ProServices from './pages/ProServices';
import ProBookings from './pages/ProBookings';
import Messages from './pages/Messages';
import Earnings from './pages/Earnings';
import Tickets from './pages/Tickets';
import TicketDetails from './pages/TicketDetails';
import SupportChat from './pages/SupportChat';
import Analytics from './pages/Analytics';
import KnowledgeBase from './pages/KnowledgeBase';
import SupportFeedback from './pages/SupportFeedback';
import RaiseTicket from './pages/RaiseTicket';
import RoleBasedRoute from './components/RoleBasedRoute';
import { 
  UserDashboard, 
  AdminDashboard, 
  ProDashboard, 
  SupportDashboard, 
  Unauthorized 
} from './pages/Dashboards';
import './styles/global.css';

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* User Routes */}
      <Route element={<RoleBasedRoute allowedRoles={['user']} />}>
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/services" element={<ServiceSearch />} />
        <Route path="/booking" element={<BookingForm />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/raise-ticket" element={<RaiseTicket />} />
        <Route path="/profile" element={<Profile />} />
      </Route>

      {/* Admin Routes */}
      <Route element={<RoleBasedRoute allowedRoles={['admin']} />}>
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/manage-users" element={<ManageUsers />} />
        <Route path="/manage-services" element={<ManageServices />} />
        <Route path="/manage-bookings" element={<ManageBookings />} />
        <Route path="/revenue" element={<Revenue />} />
        <Route path="/settings" element={<SystemSettings />} />
      </Route>

      {/* Professional Routes */}
      <Route element={<RoleBasedRoute allowedRoles={['professional']} />}>
        <Route path="/pro-dashboard" element={<ProDashboard />} />
        <Route path="/pro-profile" element={<ProProfile />} />
        <Route path="/pro-services" element={<ProServices />} />
        <Route path="/pro-bookings" element={<ProBookings />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/earnings" element={<Earnings />} />
      </Route>

      {/* Support Routes */}
      <Route element={<RoleBasedRoute allowedRoles={['support']} />}>
        <Route path="/support-dashboard" element={<SupportDashboard />} />
        <Route path="/tickets" element={<Tickets />} />
        <Route path="/ticket-details" element={<TicketDetails />} />
        <Route path="/support-chat" element={<SupportChat />} />
        <Route path="/support-feedback" element={<SupportFeedback />} />
        <Route path="/support-analytics" element={<Analytics />} />
        <Route path="/kb" element={<KnowledgeBase />} />
      </Route>

      {/* Generic Redirects */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
