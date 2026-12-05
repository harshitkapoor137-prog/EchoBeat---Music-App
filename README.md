# EchoBeat — React edition

A Vite + React migration of the original EchoBeat music and podcast app. This branch preserves the original interface, original stylesheet, app markup, catalogue, authentication screens, playlists, search, recents, settings, sidebars, and queue behaviours. React owns the app entry point and the upgraded full-screen player.

## Run locally

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

## Full-screen player upgrades

- Elapsed time and total duration, with seeking.
- Previous, next, play/pause, shuffle and repeat.
- Volume control.
- Audio / video mode switch.
- Returning from video resumes audio when audio had been playing.
- Switching tracks while video mode is active returns to the audio view.
- Keyboard: Space toggles playback, left/right arrows seek five seconds, Escape closes the overlay.

## Audio, podcasts and video

The original `image/` and `music/` directories remain at the project root. The Vite build copies them into the `dist/` output so original relative asset paths continue working.

Podcast episodes are retained at `music/podcasts/*.mpeg`.

The song MP3 files are stored in Git LFS. **Enable Git LFS in the Vercel project before deploying this branch:** Vercel Dashboard → Project → Settings → Git → Git Large File Storage. Redeploy after enabling it. With LFS disabled, the files checked out for the build may be small pointer files, not playable MP3 audio. See [Vercel Git settings](https://vercel.com/docs/project-configuration/git-settings).

Although the original repository contained no local music-video files, `src/videoSources.js` now includes verified official artist-channel YouTube videos for Starboy, Save Your Tears, and Blinding Lights. Add authorized MP4/WebM URLs or YouTube watch links for other tracks in that file; the React player resolves direct files or uses a privacy-enhanced YouTube embed. Tracks without a configured source show a clear missing-source prompt.

## Vercel preview

Import the existing GitHub repository in Vercel (or use the existing Vercel project), then deploy the `react-migration` branch as a Preview deployment. The root-level Vercel configuration specifies:

- Build command: `npm run build`
- Output directory: `dist`
- Framework: Vite

The existing production branch remains unchanged.
