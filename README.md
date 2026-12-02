# restore-drill-app

A small helper image for the Astris restore drill and restore canary. It holds Node 22 and the `pg` package, nothing else. The drill sets the start command, `DATABASE_URL` and `DRILL_SQL`; the image holds no data and no secrets.
