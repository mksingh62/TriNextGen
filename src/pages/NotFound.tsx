import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NotFound: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    console.error('404 Error: User attempted to access non-existent route:', location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-primary-dark text-off-white flex items-center justify-center p-page-margin-mobile">
      <div className="max-w-lg w-full p-gutter-xl bg-secondary-dark border border-border-dark rounded-sm flex flex-col gap-gutter-md text-center">
        <span className="font-label text-label-md text-cyan uppercase">ERROR 404 // ROUTE NOT FOUND</span>
        <h1 className="font-display text-display-lg text-off-white">404</h1>
        <p className="font-body text-body-md text-muted-text">
          The page you requested could not be located on TRINEXTGEN.
        </p>
        <div className="pt-gutter-sm">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm bg-electric-blue text-on-electric-blue rounded-xs font-headline text-label-lg hover:bg-off-white hover:text-primary-dark transition-colors"
          >
            <span>Return to Home</span>
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              north_east
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
