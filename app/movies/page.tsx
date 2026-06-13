'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import axios from 'axios';

type Show = {
  id: number;
  name: string;
  image: { medium: string } | null;
  rating: { average: number | null };
  genres: string[];
};

const SHOWS_PER_PAGE = 12;

export default function MoviesList() {
  const [shows, setShows] = useState<Show[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function fetchShows() {
      setError(null);
      setLoading(true);

      try {
        const res = await axios.get<Show[]>('https://api.tvmaze.com/shows');
        setShows(res.data);
      } catch (err) {
        if (axios.isAxiosError(err)) {
          console.error('API error:', err.response?.status, err.message);
        }
        setError('Failed to load shows. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    fetchShows();
  }, []);

  const filteredShows = shows.filter((show) =>
    show.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const totalPages = Math.ceil(filteredShows.length / SHOWS_PER_PAGE);
  const startIndex = (currentPage - 1) * SHOWS_PER_PAGE;
  const currentShows = filteredShows.slice(startIndex, startIndex + SHOWS_PER_PAGE);

  function goToPage(page: number) {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p className="loading-text">Loading movies...</p>
      </div>
    );
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h1 className="page-title">Popular Shows</h1>

      {/* Search Bar */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search shows..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        {searchQuery && (
          <button className="search-clear" onClick={() => setSearchQuery('')}>
            ✕
          </button>
        )}
      </div>

      {/* Results count */}
      {searchQuery && (
        <p className="search-results-count">
          {filteredShows.length === 0
            ? 'No shows found'
            : `${filteredShows.length} show${filteredShows.length === 1 ? '' : 's'} found`}
        </p>
      )}

      {/* Shows Grid */}
      {currentShows.length > 0 ? (
        <div className="movies-grid">
          {currentShows.map((show) => (
            <Link
              href={`/movies/${show.id}`}
              key={show.id}
              className="movie-card"
            >
              {show.image ? (
                <Image
                  src={show.image.medium}
                  alt={show.name}
                  width={210}
                  height={295}
                  className="movie-poster"
                />
              ) : (
                <div className="no-image">No Image</div>
              )}

              <div className="movie-info">
                <h2 className="movie-title">{show.name}</h2>
                <p className="movie-genre">
                  {show.genres?.length ? show.genres.join(', ') : 'N/A'}
                </p>
                <p className="movie-rating">
                  ⭐ {show.rating?.average ?? 'No rating'}
                </p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="no-results">
          <p>
            😕 No shows match{' '}
            <strong>&ldquo;{searchQuery}&rdquo;</strong>
          </p>
          <button
            className="search-clear-btn"
            onClick={() => setSearchQuery('')}
          >
            Clear Search
          </button>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="pagination-btn"
          >
            ← Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => goToPage(page)}
              className={`pagination-btn ${
                currentPage === page ? 'pagination-btn-active' : ''
              }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="pagination-btn"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}