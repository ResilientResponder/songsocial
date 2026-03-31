# SongSocial Landing Page

This project was cleaned up from a Manus export and converted into a GitHub-ready static Vite site.

## What changed

- Removed Manus runtime plugin and debug collector wiring
- Removed Manus-only server hosting code
- Removed Manus host restrictions from Vite config
- Changed the build output to a static `dist/` folder
- Added GitHub Pages support with a generated `404.html` for refresh-safe routing
- Removed the analytics placeholder script that would break without Manus-style env values

## Run locally

```bash
pnpm install
pnpm dev
```

## Build

```bash
pnpm build
```

## Deploy to GitHub Pages

1. Create a new GitHub repository and upload this project.
2. Push the repository to GitHub.
3. In GitHub, go to **Settings > Pages**.
4. Under **Build and deployment**, choose **GitHub Actions**.
5. The included workflow in `.github/workflows/deploy.yml` will build and deploy the site.

## Notes

- The page still references some externally hosted image assets. The site can still work, but for full ownership you should replace those image URLs with files stored in `client/public/`.
- An unused Google Maps component from the Manus export was removed because GitHub Pages is static-only and the component depended on an external proxy service.
- If you later add a custom form backend, Netlify Forms, Formspree, or a serverless function will be a better fit than GitHub Pages alone.
