# Tere Team Portal — Dev Web App

A modern, mobile-first internal web app for Variedades Tere / Tere Fashion.

## What is included

- Refined light UI with warm gold/tan accents and a less sparse app shell
- Mock login for Owner/Admin/Employee accounts
- Imported product database from your uploaded CSV
- Product images are normalized from Wix media filenames into `https://static.wixstatic.com/media/...` URLs when possible
- Product Finder with:
  - Camera-based prototype
  - Mock confidence matches
  - Manual search by name, brand, SKU, style, category, color, and description
  - Clickable product cards
  - Full product detail modal with image gallery, description, price, SKU/style, and store availability
- CSV import tool with preview and image count
- Store assignment management: Chamblee, Duluth, or both
- Weekly schedule builder with:
  - Drag/drop shift movement between employees and days
  - Click-to-edit shift modal
  - Editable start time, end time, employee, day, location, role, and notes
  - Delete shift action
  - Employee shift cards showing clear Chamblee/Duluth location
- Availability submission with two-week deadline warning
- Time-off approval workflow
- Announcements/messages page
- Dev/prod environment examples
- Supabase schema starter

## Local setup

```bash
npm install
cp .env.development.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Demo accounts

- `tere` / `Tere123!`
- `ryan` / `Ryan123!`
- `martha` / `Martha123!`
- `dicarlis` / `Dicarlis123!`
- `beverly` / `Beverly123!`
- `rosy` / `Rosy123!`
- `maria` / `Maria123!`
- `arbelia` / `Arbelia123!`

## Important localStorage note

This dev app stores mock data in your browser localStorage. If you previously ran an older version and the product/schedule data looks stale, open your browser developer tools and clear localStorage for `localhost:3000`, then refresh.

## GitHub + Render dev deployment

1. Create a new GitHub repo named `tere-team-portal-dev`.
2. Upload/push this folder to GitHub.
3. In Render, create **New > Web Service**.
4. Connect the GitHub repo.
5. Use these settings:
   - Environment: `Node`
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Branch: `main` or `dev`
6. Add Render environment variables:
   - `NEXT_PUBLIC_APP_ENV=development`
   - `NEXT_PUBLIC_USE_MOCK_DATA=true`
7. Deploy.

## Recommended dev/prod setup

Use two Render services later:

- `tere-team-portal-dev` for testing
- `tere-team-portal-prod` for real employee use

Use two Supabase projects later:

- `tere-team-dev`
- `tere-team-prod`

Keep CSV imports, fake schedules, and experimental AI matching in dev first. Only promote stable features/data to production.
