import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout.jsx';
import FormField from '../components/FormField.jsx';
import PasswordField from '../components/PasswordField.jsx';
import Alert from '../components/Alert.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import useForm from '../hooks/useForm.js';
import { loginRules } from '../utils/validation.js';

export default function Login() {
  const { login, notice } = useAuth();
  const { field, handleSubmit, formError, submitting } = useForm(
    { email: '', password: '' },
    loginRules,
    login
  );

  return (
    <AuthLayout title="Log in" subtitle="Open your customer list.">
      <form onSubmit={handleSubmit} noValidate className="space-y-2">
        <Alert type="info">{!formError && notice}</Alert>
        <Alert>{formError}</Alert>

        <FormField label="Email" type="email" autoComplete="email" {...field('email')} />
        <PasswordField label="Password" autoComplete="current-password" {...field('password')} />

        <button type="submit" className="btn btn-primary w-full" disabled={submitting}>
          {submitting ? 'Logging in…' : 'Log in'}
        </button>
      </form>

      <p className="mt-6 text-sm text-muted">
        New here?{' '}
        <Link to="/register" className="text-link">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}
