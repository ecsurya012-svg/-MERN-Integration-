import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import GuestRoute from './components/GuestRoute.jsx';
import Register from './pages/Register.jsx';
import Login from './pages/Login.jsx';
import Userdata from './pages/Userdata.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/customers" replace />} />

      {/* Only for visitors who are not logged in */}
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Only for logged-in users */}
      <Route element={<ProtectedRoute />}>
        <Route path="/customers" element={<Userdata />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
