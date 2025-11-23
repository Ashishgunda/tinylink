TinyLink – URL Shortener

TinyLink is a small URL-shortening app built with Next.js, TypeScript, and a simple database.
You can create short links, track clicks, view stats, and delete links.

Features

Create short links (random or custom codes)

Redirect using /code

Track clicks + last clicked timestamp

Stats page for every link: /code/<shortcode>

Delete a link from the dashboard

Tech Stack:

Next.js 16 (App Router)

React

TypeScript

Tailwind CSS

SQLite/Postgres (depending on environment)

How to Run:

Install dependencies:

npm install

Create .env.local:

DATABASE_URL=file:./dev.db
NEXT_PUBLIC_BASE_URL=http://localhost:3000

Start the app:

npm run dev

Open:

http://localhost:3000

API Endpoints
Method Endpoint Description
GET /api/links Get all links
POST /api/links Create a short link
GET /api/links/:code Get stats for a link
DELETE /api/links/:code Delete a link
Assumptions

Custom codes must be 6–8 characters.

URLs must include https://.

Duplicate codes are not allowed.
