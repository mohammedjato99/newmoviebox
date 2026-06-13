import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="hero min-h-screen">
      <h1 className="hero-title">404 — Page Not Found</h1>

      <p className="hero-subtitle">
        The page you’re looking for doesn’t exist or has been moved.
      </p>

      <Link href="/" className="hero-btn">
        Go Home →
      </Link>
    </div>
  );
}