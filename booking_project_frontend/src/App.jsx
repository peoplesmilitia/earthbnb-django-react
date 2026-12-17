import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from './contexts/AuthContext'
import { NotificationProvider } from './contexts/NotificationContext'
import { PropertySearchFiltersProvider } from './contexts/PropertySearchFiltersContext'
import ProtectedRoute from './components/auth/ProtectedRoute'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import PropertyDetailsPage from './pages/PropertyDetailsPage'
import HostDetailsPage from './pages/HostDetailsPage'
import AddListingPage from './pages/AddListingPage'
import EditPropertyPage from './pages/EditPropertyPage'
import MyBookingsPage from './pages/MyBookingsPage'
import FavoritesPage from './pages/FavoritesPage'
import NotFoundPage from './pages/NotFoundPage'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <NotificationProvider>
        <AuthProvider>
          <PropertySearchFiltersProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route
                  path="/properties/:id"
                  element={
                    <ProtectedRoute>
                      <PropertyDetailsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/my-bookings"
                  element={
                    <ProtectedRoute>
                      <MyBookingsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/favorites"
                  element={
                    <ProtectedRoute>
                      <FavoritesPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/hosts/:id"
                  element={
                    <ProtectedRoute requiredRole="host">
                      <HostDetailsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/listings/add"
                  element={
                    <ProtectedRoute requiredRole="host">
                      <AddListingPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/listings/:id/edit"
                  element={
                    <ProtectedRoute requiredRole="host">
                      <EditPropertyPage />
                    </ProtectedRoute>
                  }
                />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </BrowserRouter>
          </PropertySearchFiltersProvider>
        </AuthProvider>
      </NotificationProvider>
    </QueryClientProvider>
  )
}

export default App