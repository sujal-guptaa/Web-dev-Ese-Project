import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ProtectedRoutes from './shared/ProtectedRoutes'

import AdminLayout from './admin/AdminLayout.jsx'
import AdminDashboardPage from './admin/AdminDashboardPage'
import AdminBookPage from './admin/AdminBookPage.jsx'
import AdminUserPage from './admin/AdminUserPage.jsx'
import AdminFinePage from './admin/AdminFinePage.jsx'
import UserLayout from './users/UserLayout.jsx'
import UserDashboardPage from './users/UserDashboardPage.jsx'
import UserBookPage from './users/UserBookPage.jsx'
import UserEditedProfile from './users/UserEditedProfile.jsx'
const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/login' element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Protected Routes */}
      {/* ADMIN */}
      <Route element={<ProtectedRoutes allowedRole="admin" />}>
        <Route path='/admin' element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path='books' element={<AdminBookPage />} />
            <Route path='users' element={<AdminUserPage />} />
            <Route path='fines' element={<AdminFinePage />} />
        </Route>
        </Route>
        <Route element={<ProtectedRoutes allowedRole="user" />}>
          <Route path='/user' element={<UserLayout />} >
          <Route index element={<Navigate to="/user/dashboard" replace />} />
          <Route path='dashboard' element={<UserDashboardPage />} />
          <Route path='books' element={<UserBookPage />} />
          <Route path='profile' element={<UserEditedProfile />} /> 
          </Route>
      </Route>
      <Route path='*' element={<Navigate to='/' replace />} />
    </Routes>
  )
}

export default App
