import React, { useEffect, useState } from 'react';
import legacyMarkup from './legacy.html?raw';
import FullscreenPlayer from './components/FullscreenPlayer.jsx';

export default function App() {
  const [legacyReady, setLegacyReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    import('./legacy.js')
      .then(() => {
        if (!cancelled) setLegacyReady(true);
      })
      .catch((error) => {
        console.error('[EchoBeat] Could not initialise the original application:', error);
      });
    return () => { cancelled = true; };
  }, []);

  return (
    <>
      <div id="echobeat-legacy-root" dangerouslySetInnerHTML={{ __html: legacyMarkup }} />
      <FullscreenPlayer legacyReady={legacyReady} />
    </>
  );
}