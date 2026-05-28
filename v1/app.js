const express = require("express");
const path = require("path");
const routes = require("./routes/routes");
const db = require("./models/persistence");

const app = express();
const PORT = 8020;


// Einstellungen
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Testdaten beim Start importieren
db.subscribe("https://feeds.megaphone.fm/FSI1483080183", () => {
  db.subscribe("https://workingdraft.de/feed/", () => {
    console.log("Podcasts importiert.");
  });
});


// Routing
app.use("/", routes);


// 404 – Fallback
app.use((req, res) => {
  res.status(404).render("404", { url: req.originalUrl });
});

// Server starten
app.listen(PORT, () => {
  console.log(`Server läuft auf http://localhost:${PORT}`);
});
