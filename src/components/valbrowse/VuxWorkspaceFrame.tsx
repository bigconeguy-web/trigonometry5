import React, { useMemo } from 'react';
import { EULER_STUDY_CATALOG } from '../../data/studyCatalog';
import { buildValBrowseBlobHtml } from '../../utils/valbrowseBlobHtml';

export const VuxWorkspaceFrame: React.FC = () => {
  const valbrowseDocHtml = useMemo(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    return buildValBrowseBlobHtml(origin, EULER_STUDY_CATALOG);
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#000000] flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Vux Workspace"
    >
      <iframe
        data-testid="valbrowse-blob-iframe"
        srcDoc={valbrowseDocHtml}
        title="Vux Workspace"
        allow="autoplay; gamepad; fullscreen; clipboard-read; clipboard-write"
        className="w-full h-full border-0 bg-[#000000]"
      />
    </div>
  );
};

export default VuxWorkspaceFrame;
