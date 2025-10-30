
import React from 'react';

export const HouseIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8h5z" />
  </svg>
);

export const TreeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M12 2C9.24 2 7 4.24 7 7c0 2.22 1.44 4.1 3.44 4.73-.2.48-.44.93-.44 1.27 0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5c0-.34-.24-.79-.44-1.27C15.56 11.1 17 9.22 17 7c0-2.76-2.24-5-5-5zm-2 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5zM12 15c-2.7 0-5.81 1.25-6 3h12c-.19-1.75-3.3-3-6-3z" />
     <path d="M17 12c-1.66 0-3 1.34-3 3 0 1.3.84 2.4 2 2.82V22h2v-4.18c1.16-.42 2-1.52 2-2.82 0-1.66-1.34-3-3-3z"/>
    <path d="M18 2c-2.76 0-5 2.24-5 5v.51c.58.26 1.12.64 1.6 1.1l.4.36c1.32 1.18 3.28 1.18 4.6 0l.4-.36c.48-.46 1.02-.84 1.6-1.1V7c0-2.76-2.24-5-5-5z"/>
  </svg>
);

export const EraserIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M20.41 6.09l-2.5-2.5c-.78-.78-2.05-.78-2.83 0L2.25 16.42c-.39.39-.39 1.02 0 1.41l2.5 2.5c.39.39 1.02.39 1.41 0L19.58 8.91c.78-.78.78-2.05 0-2.82zM6.08 18.92l-1.5-1.5L15.67 6.33l1.5 1.5L6.08 18.92z" />
  </svg>
);
