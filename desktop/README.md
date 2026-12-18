# Windows build

This folder wraps the same single-file calculator HTML the Android APK is built
from into a native Windows app with Tauri. Nothing of the app itself changes:
`src/index.html` is the exact file, and it is embedded into the binary at build
time.

The result is one portable `.exe` for Windows 10/11 64-bit. Nothing to install;
it uses the WebView2 runtime that ships with Windows.

## How a build happens

Nothing is built on a computer. The workflow in
`.github/workflows/desktop-build.yml` runs on GitHub's own machine:

1. Open the repo's **Actions** tab, pick **Desktop build (Windows)**, press **Run workflow**.
2. Wait for the job to turn green (about 10 minutes).
3. The file lands on the release page for the tag in `RELEASE_TAG` at the top of
   the workflow, e.g. `.../releases/tag/desktop-v1.0.3`.

## Updating the app later

Replace the app source in `app/index.txt` with the new build, bump `version` in
`src-tauri/tauri.conf.json` and `Cargo.toml`, change `RELEASE_TAG` in the
workflow, then run it again.

The download site does not offer the Windows file yet: the app has not been
launched on a Windows machine, so the page only offers the Android APK. The
release stays here, and the site can link it whenever that is wanted.
