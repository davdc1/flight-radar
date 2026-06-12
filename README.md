# Flight Radar

Personal experimental app for exploring ADS-B flight data. Fetches aircraft positions from the [OpenSky Network](https://opensky-network.org/) API, displays them on a Mapbox map, and lets you export individual flight tracks as CSV or XLSX.

## Stack

- **Client** — React + Vite, Mapbox GL
- **Server** — Express proxy to OpenSky

## Setup

Install dependencies in both folders:

```bash
cd server && npm install
cd ../client && npm install
```

Create env files:

**`server/.env`**
```
OPEN_SKY_CLIENT_ID=
OPEN_SKY_CLIENT_SECRET=
```

**`client/.env`**
```
VITE_MAPBOX_TOKEN=
```

OpenSky OAuth credentials come from an [OpenSky account](https://opensky-network.org/). The Mapbox token comes from [Mapbox](https://www.mapbox.com/).

## Run

Start the server (port 3000):

```bash
cd server && npm run dev
```

Start the client (port 5173):

```bash
cd client && npm run dev
```

The Vite dev server proxies `/api` requests to the backend.
