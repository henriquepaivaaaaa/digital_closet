# Digital Closet

Digital Closet is a personal wardrobe management app. Catalog your clothes and shoes, tag them by category and brand, track purchase price and date, mark favorites, and see stats and insights about your whole collection — all from a React dashboard backed by a lightweight Flask + SQLite API.

## Features

- **Add / edit / delete items** — category, name, brand, size, purchase price, and purchase date, with support for uploading multiple images per item
- **Categories** — Shoes, Hoodies/Sweaters, T-shirts, Jackets, Pants/Shorts, Headwear, Accessories, Other
- **Favorites** — mark any item as a favorite and browse them separately
- **Image management** — attach, add, and remove images per item; images are stored on disk and served by the API
- **Dashboard**
  - Quick stats: total items, total collection value, average price, total brands
  - Recently added items
  - Brand breakdown (item counts per brand)
  - Collection insights: most expensive item, favorite (most-owned) brand, newest and oldest purchases
  - Recent activity feed
- **Search** by item name

## Tech stack

**Backend**
- Python / Flask
- SQLite (via `sqlite3`, no ORM)
- `flask-cors` for cross-origin requests from the frontend

**Frontend**
- React 19 + Vite
- React Router
- Axios / fetch for API calls
- react-datepicker, react-icons

## Project structure

```
digital_closet/
├── app.py                 # Flask routes / API
├── database.py             # SQLite schema, queries, migrations
├── lib.py                  # Item model (used by app.py)
├── items_images/           # Uploaded item images (created at runtime)
├── digital_closet.db       # SQLite database (created at runtime)
└── digital-closet-app/     # React frontend (Vite)
    ├── src/
    │   ├── components/     # Dashboard widgets, modals, cards, sidebar, etc.
    │   ├── pages/           # One page per category, Dashboard, Favorites, Closet
    │   ├── constants/
    │   └── utils/
    └── public/
```

## Getting started

### Backend

```bash
# from the project root
pip install flask flask-cors

python app.py
```

The first run creates `digital_closet.db` and the `items_images/` folder automatically. The API runs on `http://127.0.0.1:5000` by default.

### Frontend

```bash
cd digital-closet-app
npm install
npm run dev
```

The dev server runs on Vite's default port and talks to the Flask API at `http://127.0.0.1:5000`.

## API overview

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | All items, with images |
| POST | `/item` | Add a new item (multipart form, supports `images[]`) |
| GET | `/item/<id>` | Item details + its images |
| PUT | `/item/<id>` | Edit an item |
| DELETE | `/item/<id>` | Delete an item and its images |
| PUT | `/item/<id>/favorite` | Set favorite status |
| GET | `/favorites` | All favorited items |
| GET | `/category/<category>` | Items in a category |
| POST | `/item/<id>/image` | Add an image to an item |
| DELETE | `/image/<id>` | Delete an image |
| GET | `/items_images/<filename>` | Serve a stored image |
| GET | `/recent` | Recently added items |
| GET | `/brands` | Item count per brand |
| GET | `/brand/<brand>` | Items for a brand |
| GET | `/dashboard/stats` | Total items, value, average price, brand count |
| GET | `/dashboard/recent` | Recently added items (dashboard widget) |
| GET | `/dashboard/brands` | Brand counts (dashboard widget) |
| GET | `/dashboard/insights` | Most expensive item, favorite brand, newest/oldest purchase |
| GET | `/dashboard/activity` | Recent activity feed |

## Roadmap

- **AI outfit generator** — using a local **Qwen2-0.5B-Instruct** model to generate images of outfits assembled from clothes the user selects from their closet. Not implemented yet.
- Item search endpoint exposed to the frontend
- Editable image order / cover image per item

## Notes

- Images are saved to `items_images/` with a UUID-prefixed filename to avoid collisions; make sure this folder is writable.
- `digital_closet.db` and `items_images/` should be gitignored, since they hold local/user data.
