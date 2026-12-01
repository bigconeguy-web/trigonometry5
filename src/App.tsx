import React, { Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import {
  isInsideStandaloneBlobFrame,
  isStandaloneControlKeyTrigger,
  triggerPanicRedirect,
} from './utils/valbrowseConfig';
import {
  launchStandaloneBlobWindow,
  shouldAutoLaunchStandaloneBlob,
} from './utils/blobLauncher';

const EulerPathPortal = React.lazy(() =>
  import('./components/EulerPathPortal').then((m) => ({ default: m.EulerPathPortal }))
);
const VuxWorkspaceFrame = React.lazy(() => import('./components/valbrowse/VuxWorkspaceFrame'));

export default function App() {
  const isInsideBlob = useMemo(() => {
    try {
      return (
        typeof window !== 'undefined' &&
        isInsideStandaloneBlobFrame(window.location.search, window.name)
      );
    } catch {
      return false;
    }
  }, []);

  const shouldAutoLaunch = useMemo(() => {
    try {
      return typeof window !== 'undefined' && !isInsideBlob && shouldAutoLaunchStandaloneBlob(window);
    } catch {
      return false;
    }
  }, [isInsideBlob]);

  const [popupBlockedOverlay, setPopupBlockedOverlay] = useState(false);
  const autoLaunchAttemptedRef = useRef(false);

  const handleOpenStandaloneBlob = useCallback(() => {
    const res = launchStandaloneBlobWindow({
      currentHref: window.location.href,
      redirectParentOnOpen: true,
    });
    if (res.blocked) {
      setPopupBlockedOverlay(true);
    } else {
      setPopupBlockedOverlay(false);
    }
  }, []);

  // Automatically open the standalone :blob popup immediately on startup before paint
  useLayoutEffect(() => {
    if (!shouldAutoLaunch || autoLaunchAttemptedRef.current) return;
    autoLaunchAttemptedRef.current = true;
    handleOpenStandaloneBlob();
  }, [shouldAutoLaunch, handleOpenStandaloneBlob]);

  // Any keypress when popup-blocked (or Control key on ?noblob=1) opens the standalone :blob popup; Escape inside blob triggers panic redirect
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!isInsideBlob && popupBlockedOverlay && !e.repeat && e.key !== 'Escape') {
        handleOpenStandaloneBlob();
        return;
      }
      if (!isInsideBlob && isStandaloneControlKeyTrigger(e)) {
        handleOpenStandaloneBlob();
        return;
      }
      if (isInsideBlob && e.key === 'Escape') {
        e.preventDefault();
        triggerPanicRedirect(document, window);
      }
    };

    const onMessage = (ev: MessageEvent) => {
      if (isInsideBlob && ev?.data?.type === 'valbrowse-panic') {
        triggerPanicRedirect(document, window);
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('message', onMessage);
    return () => {
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('message', onMessage);
    };
  }, [isInsideBlob, popupBlockedOverlay, handleOpenStandaloneBlob]);

  if (isInsideBlob) {
    return (
      <Suspense
        fallback={
          <div className="fixed inset-0 z-50 bg-[#000000] text-zinc-200 flex items-center justify-center text-xs font-mono">
            Starting Vux Workspace...
          </div>
        }
      >
        <VuxWorkspaceFrame />
      </Suspense>
    );
  }

  if (shouldAutoLaunch && !popupBlockedOverlay) {
    return <div className="fixed inset-0 bg-[#000000]" aria-hidden="true" />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center text-sm text-slate-500">
            Loading EulerPath...
          </div>
        }
      >
        <EulerPathPortal />
      </Suspense>

      {popupBlockedOverlay && (
        <button
          type="button"
          data-testid="click-to-launch-overlay"
          aria-label="Click Anywhere to Open Standalone :blob"
          onClick={handleOpenStandaloneBlob}
          className="fixed inset-0 z-[100] w-screen h-screen bg-[#000000] text-white flex flex-col items-center justify-center p-6 cursor-pointer select-none border-0 outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          <span className="max-w-md w-full rounded-xl bg-[#0a0a0a] border border-[#1f1f1f] px-8 py-7 flex flex-col items-center text-center gap-3 shadow-2xl">
            <span className="w-11 h-11 rounded-lg bg-[#141414] border border-[#262626] flex items-center justify-center text-zinc-100">
              <ExternalLink className="w-5 h-5" />
            </span>
            <span className="text-base font-semibold tracking-tight text-white">
              Click Anywhere to Open Standalone :blob
            </span>
            <span className="text-xs text-zinc-400 leading-relaxed">
              Your browser paused the automatic popup window. Click anywhere or press any key to open the standalone Classroom-cloaked :blob window.
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
