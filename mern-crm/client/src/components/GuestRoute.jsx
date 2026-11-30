import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import SessionGate from './SessionGate.jsx';

export default function GuestRoute() {
  const { user } = useAuth();

  return (
    <SessionGate>{user ? <Navigate to="/customers" replace /> : <Outlet />}</SessionGate>
  );
}
