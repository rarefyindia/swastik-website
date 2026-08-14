import React from 'react';
import { Link } from 'react-router-dom';
import { Home as HomeIcon } from 'lucide-react';

export default function NotFound() {
  return (
    <div style={{
      minHeight: '70vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '120px 24px 80px',
    }}>
      <h1 style={{ fontSize: '4rem', color: 'var(--color-primary)', marginBottom: 16 }}>404</h1>
      <p style={{ marginBottom: 28, maxWidth: 420 }}>
        The page you're looking for doesn't exist. It may have been moved or the link may be incorrect.
      </p>
      <Link to="/" className="btn btn-primary">
        <HomeIcon size={18} /> Back To Home
      </Link>
    </div>
  );
}
