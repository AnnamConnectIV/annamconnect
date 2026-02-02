import { Link } from 'react-router-dom';
import { Home, AlertCircle } from 'lucide-react';

export function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-annam-bg-light to-white flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <AlertCircle className="w-20 h-20 text-annam-secondary mx-auto mb-6" />
        <h1 className="text-6xl text-annam-primary mb-4">404</h1>
        <h2 className="text-annam-primary mb-4">Page Not Found</h2>
        <p className="text-gray-600 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-annam-cta text-white rounded-lg hover:bg-opacity-90 transition-all shadow-lg"
        >
          <Home className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
