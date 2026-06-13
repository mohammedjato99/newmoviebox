'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import axios from 'axios';

type ShowDetail = {
  id: number;
  name: string;
  image: { original: string } | null;
  rating: { average: number | null };
  genres: string[];
  summary: string | null;
  language: string;
  status: string;
  premiered: string | null;
};

type CastMember = {
  person: {
    id: number;
    name: string;
    image: { medium: string } | null;
  };
  character: {
    name: string;
  };
};

type ShowImage = {
  id: number;
  type: string;
  image: { original: string; medium: string };
};

export default function MovieDetails() {
  const params = useParams();
  const [show, setShow] = useState<ShowDetail | null>(null);
  const [cast, setCast] = useState<CastMember[]>([]);
  const [images, setImages] = useState<ShowImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    async function fetchAll() {
      setShow(null);
      setCast([]);
      setImages([]);
      setError(null);
      setLoading(true);

      try {
        const [showRes, castRes, imagesRes] = await Promise.all([
          axios.get<ShowDetail>(`https://api.tvmaze.com/shows/${params.id}`),
          axios.get<CastMember[]>(
            `https://api.tvmaze.com/shows/${params.id}/cast`
          ),
          axios.get<ShowImage[]>(
            `https://api.tvmaze.com/shows/${params.id}/images`
          ),
        ]);

        setShow(showRes.data);
        setCast(castRes.data.slice(0, 12));
        setImages(
          imagesRes.data
            .filter(
              (img) =>
                (img.type === 'poster' || img.type === 'background') &&
                img.image?.medium &&
                img.image?.original
            )
            .slice(0, 10)
        );
      } catch (err) {
        if (axios.isAxiosError(err) && err.response?.status === 404) {
          setError('Show not found.');
        } else {
          setError('Something went wrong. Please try again.');
        }
      } finally {
        setLoading(false);
      }
    }

    fetchAll();
  }, [params.id]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p className="loading-text">Loading show...</p>
      </div>
    );
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!show) {
    return null;
  }

  const cleanSummary = show.summary
    ? show.summary.replace(/<[^>]*>/g, '')
    : 'No summary available.';

  return (
    <div className="detail-container">
      <Link href="/movies" className="back-link">
        ← Back to Movies
      </Link>

      {/* Main Info */}
      <div className="detail-card">
        {show.image && (
          <Image
            src={show.image.original}
            alt={show.name}
            width={400}
            height={560}
            className="detail-poster"
          />
        )}

        <div className="detail-info">
          <h1 className="detail-title">{show.name}</h1>

          <div className="detail-meta">
            <span>⭐ {show.rating.average ?? 'N/A'}</span>
            <span>🌍 {show.language}</span>
            <span>📺 {show.status}</span>
            {show.premiered && <span>📅 {show.premiered}</span>}
          </div>

          <div className="detail-genres">
            {show.genres.map((genre) => (
              <span key={genre} className="genre-tag">
                {genre}
              </span>
            ))}
          </div>

          <p className="detail-summary">{cleanSummary}</p>
        </div>
      </div>

      {/* Images Gallery */}
      {images.length > 0 && (
        <section className="section">
          <h2 className="section-title">📸 Gallery</h2>
          <div className="gallery-grid">
            {images.map((img) => (
              <Image
                key={img.id}
                src={img.image.medium}
                alt="Show image"
                width={160}
                height={220}
                className="gallery-img"
                onClick={() => setSelectedImage(img.image.original)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Cast */}
      {cast.length > 0 && (
        <section className="section">
          <h2 className="section-title">🎭 Cast</h2>
          <div className="cast-grid">
            {cast.map((member) => (
              <div key={member.person.id} className="cast-card">
                {member.person.image ? (
                  <Image
                    src={member.person.image.medium}
                    alt={member.person.name}
                    width={120}
                    height={160}
                    className="cast-img"
                  />
                ) : (
                  <div className="cast-no-img">No Photo</div>
                )}
                <p className="cast-name">{member.person.name}</p>
                <p className="cast-character">as {member.character.name}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Lightbox */}
      {selectedImage && (
        <div className="lightbox" onClick={() => setSelectedImage(null)}>
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="lightbox-close"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>
            <Image
              src={selectedImage}
              alt="Full size"
              width={800}
              height={600}
              className="lightbox-img"
            />
          </div>
        </div>
      )}
    </div>
  );
}