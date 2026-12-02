# restore-drill-app

A small helper image for the Astris restore drill and restore canary. It holds Node 22, the `pg` package and `server.js`: on port 8080, `GET /` creates table `items` if it is missing and answers `rows: <n>`, and `GET /health` answers `ok` without the database. The drill sets the start command, `DATABASE_URL` and `DRILL_SQL`; the image holds no data and no secrets.
