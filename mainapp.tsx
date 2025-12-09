// src/App.tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/user/HomePage';
import SubmitRequestPage from './pages/user/SubmitRequestPage';
import TrackRequestPage from './pages/user/TrackRequestPage';
import ReviewPage from './pages/user/ReviewPage';
import MechanicLogin from './pages/mechanic/MechanicLogin';
import JobRequestsPage from './pages/mechanic/JobRequestsPage';
import AcceptedJobsPage from './pages/mechanic/AcceptedJobsPage';
import CompletionFormPage from './pages/mechanic/CompletionFormPage';
import AdminDashboard from './pages/admin/Dashboard';
import RequestsManagement from './pages/admin/RequestsManagement';
import MechanicsPage from './pages/admin/MechanicsPage';
import UsersPage from './pages/admin/UsersPage';

function App() {
  // In a real app, this would come from authentication context
  const userRole: 'user' | 'mechanic' | 'admin' = 'user';
  const isAuthenticated = true;

  return (
    <Router>
      <Routes>
        {/* User Routes */}
        <Route path="/" element={<Layout role="user" />}>
          <Route index element={<HomePage />} />
          <Route path="submit-request" element={<SubmitRequestPage />} />
          <Route path="track-request" element={<TrackRequestPage />} />
          <Route path="review/:requestId" element={<ReviewPage />} />
        </Route>

        {/* Mechanic Routes */}
        <Route path="/mechanic" element={<Layout role="mechanic" />}>
          <Route path="login" element={<MechanicLogin />} />
          <Route path="jobs" element={<JobRequestsPage />} />
          <Route path="accepted-jobs" element={<AcceptedJobsPage />} />
          <Route path="complete/:requestId" element={<CompletionFormPage />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<Layout role="admin" />}>
          <Route index element={<AdminDashboard />} />
          <Route path="requests" element={<RequestsManagement />} />
          <Route path="mechanics" element={<MechanicsPage />} />
          <Route path="users" element={<UsersPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;