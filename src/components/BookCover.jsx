import { useState } from "react";
import "../styles/covers.css";

const THEMES = [
  { bg: "#3b0f18", ink: "#f1e6d2", accent: "#d4a94f", motif: "sword" },
  { bg: "#1d1530", ink: "#ece6f7", accent: "#c9b3ff", motif: "moon" },
  { bg: "#0f1b17", ink: "#e6efe8", accent: "#9fc4a8", motif: "arch" },
  { bg: "#14233d", ink: "#e8eef8", accent: "#e0b85c", motif: "key" },
];

const MOTIFS = {
  sword: (
    <>
      <path d="M50 6l6 52H44zM28 58h44M50 58v26" />
      <circle cx="50" cy="90" r="4" />
    </>
  ),
  moon: (
    <>
      <path d="M62 12A38 38 0 1 0 88 66 31 31 0 0 1 62 12z" />
      <path d="M22 20l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM78 84l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5z" />
    </>
  ),
  arch: (
    <path d="M22 92V46C22 24 38 10 50 4c12 6 28 20 28 42v46M36 92V50c0-14 7-24 14-30 7 6 14 16 14 30v42M50 20v72M14 92h72" />
  ),
  key: (
    <>
      <circle cx="50" cy="24" r="14" />
      <circle cx="50" cy="24" r="5" />
      <path d="M50 38v54M50 66h16M50 82h12" />
    </>
  ),
};

const themeOf = (book) =>
  THEMES[Math.max(0, (Number(book.categoryId) || 1) - 1) % THEMES.length];

export default function BookCover({ book }) {
  const [failed, setFailed] = useState(false);
  const label = `Обложка книги «${book.title}»`;

  if (book.coverUrl && !failed) {
    return (
      <img
        className="cover"
        src={book.coverUrl}
        alt={label}
        loading="lazy"
        onError={() => setFailed(true)}
      />
    );
  }

  const theme = themeOf(book);
  return (
    <div
      className="book-art"
      style={{
        "--art-bg": theme.bg,
        "--art-ink": theme.ink,
        "--art-accent": theme.accent,
      }}
      role="img"
      aria-label={label}
    >
      <span className="book-art__title">{book.title}</span>
      <svg
        className="book-art__motif"
        viewBox="0 0 100 100"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {MOTIFS[theme.motif]}
      </svg>
      <span className="book-art__author">{book.author}</span>
    </div>
  );
}
