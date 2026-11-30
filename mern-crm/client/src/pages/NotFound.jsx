import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="mx-auto max-w-md px-4 py-24 text-center">
      <h1 className="text-3xl">Page not found</h1>
      <p className="mt-3 mb-8 text-muted">There is nothing at this address.</p>
      <Link to="/" className="btn btn-primary">
        Go to your customers
      </Link>
    </main>
  );
}
