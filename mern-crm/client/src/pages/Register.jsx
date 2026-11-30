import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout.jsx';
import FormField from '../components/FormField.jsx';
import PasswordField from '../components/PasswordField.jsx';
import Alert from '../components/Alert.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import useForm from '../hooks/useForm.js';
import { registerRules } from '../utils/validation.js';

export default function Register() {
  const { register } = useAuth();
  const { field, handleSubmit, formError, submitting } = useForm(
    { name: '', email: '', password: '', confirmPassword: '' },
    registerRules,
    // confirmPassword is only needed on this page, so it is not sent to the server
    ({ name, email, password }) => register({ name, email, password })
  );

  return (
    <AuthLayout title="Create your account" subtitle="Your customer list is private to you.">
      <form onSubmit={handleSubmit} noValidate className="space-y-2">
        <Alert>{formError}</Alert>

        <FormField label="Full name" autoComplete="name" {...field('name')} />
        <FormField label="Email" type="email" autoComplete="email" {...field('email')} />
        <PasswordField
          label="Password"
          autoComplete="new-password"
          hint="At least 6 characters, with a letter and a number"
          {...field('password')}
        />
        <PasswordField
          label="Confirm password"
          autoComplete="new-password"
          {...field('confirmPassword')}
        />

        <button type="submit" className="btn btn-primary w-full" disabled={submitting}>
          {submitting ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p className="mt-6 text-sm text-muted">
        Already have an account?{' '}
        <Link to="/login" className="text-link">
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}
