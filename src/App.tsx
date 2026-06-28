import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from '@/src/components/layout/Layout';
import Dashboard from '@/src/components/dashboard/Dashboard';
import Notes from '@/src/components/notes/Notes';
import Forum from '@/src/components/forum/Forum';
import Quizzes from '@/src/components/quiz/Quizzes';
import { AuthProvider } from '@/src/context/AuthContext';
import AuthModal from '@/src/components/auth/AuthModal';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/forum" element={<Forum />} />
            <Route path="/quizzes" element={<Quizzes />} />
            <Route path="/mock-tests" element={<Quizzes />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <AuthModal />
    </AuthProvider>
  );
}
