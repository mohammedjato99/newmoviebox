import Link from 'next/link';

export default function Home() {
  return (
    <div className="hero min-h-screen">
      <h1 className="hero-title">Welcome to 🎬 MovieBase</h1>

      <p className="hero-subtitle">
        Discover the most popular movies and shows — updated daily.
      </p>

      <Link href="/movies" className="hero-btn">
        Browse Movies →
      </Link>
    </div>
  );
}