import React, { Suspense, lazy } from 'react';

export const LazyGamesView = lazy(() =>
  import('./StudyHubView').then((m) => ({ default: m.StudyHubView }))
);
export const LazyGnMathPortalView = lazy(() =>
  import('./GnMathPortalView').then((m) => ({ default: m.GnMathPortalView }))
);
export const LazyMoviesView = lazy(() =>
  import('./MoviesView').then((m) => ({ default: m.MoviesView }))
);
export const LazyMusicView = lazy(() =>
  import('./MusicView').then((m) => ({ default: m.MusicView }))
);
export const LazyBooksView = lazy(() =>
  import('./BooksView').then((m) => ({ default: m.BooksView }))
);
export const LazyVuxWorkspaceFrame = lazy(() => import('./VuxWorkspaceFrame'));

export const VuxSuspenseShell: React.FC<{
  label?: string;
  children: React.ReactNode;
}> = ({ label = 'Loading Vux module...', children }) => (
  <Suspense
    fallback={
      <div className="min-h-[220px] w-full flex items-center justify-center bg-[#000000] text-zinc-400 text-xs font-mono">
        {label}
      </div>
    }
  >
    {children}
  </Suspense>
);
