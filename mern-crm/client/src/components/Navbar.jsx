import { useAuth } from '../context/AuthContext.jsx';
import Logo from './Logo.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="bg-ink text-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Logo />
        <div className="flex items-center gap-4">
          <div className="hidden text-right text-sm leading-tight sm:block">
            <p className="font-semibold">{user.name}</p>
            <p className="text-white/65">{user.email}</p>
          </div>
          <button
            type="button"
            className="btn border border-white/30 hover:bg-white/10"
            onClick={() => logout()}
          >
            Log out
          </button>
        </div>
      </nav>
    </header>
  );
}
