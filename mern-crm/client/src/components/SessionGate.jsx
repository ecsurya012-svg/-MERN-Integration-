import { useAuth } from '../context/AuthContext.jsx';
import Alert from './Alert.jsx';
import Spinner from './Spinner.jsx';

// Holds the page back while a saved login is being checked.
export default function SessionGate({ children }) {
  const { loading, loadError, restoreSession, logout } = useAuth();

  if (loading) return <Spinner label="Checking your login" />;

  if (loadError) {
    return (
      <main className="mx-auto max-w-md space-y-4 px-4 py-16">
        <Alert>{loadError}</Alert>
        <div className="flex gap-3">
          <button type="button" className="btn btn-primary" onClick={restoreSession}>
            Try again
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => logout()}>
            Log out
          </button>
        </div>
      </main>
    );
  }

  return children;
}
