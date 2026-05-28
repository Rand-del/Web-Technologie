const express = require("express");
const db = require("../models/persistence");

const router = express.Router();

// =======================
// Startseite – Podcast-Liste
// =======================
router.get("/", (req, res) => {
  res.render("index", {
    podcasts: db.podcasts
  });
});

// =======================
// Podcast-Detailseite
// =======================
router.get("/podcast", (req, res) => {
  const pc = Number(req.query.pc);
  const podcast = db.podcasts[pc];

  if (!podcast) {
    return res.status(404).render("404", { url: req.originalUrl });
  }

  res.render("podcast", {
    podcast,
    pc
  });
});

// =======================
// Episode-Detailseite
// =======================
router.get("/episode", (req, res) => {
  const pc = Number(req.query.pc);
  const ep = Number(req.query.ep);

  const podcast = db.podcasts[pc];
  const episode = podcast?.episoden[ep];

  if (!podcast || !episode) {
    return res.status(404).render("404", { url: req.originalUrl });
  }

  res.render("episode", {
    podcast,
    episode
  });
});

// =======================
// Subscribe (POST)
// =======================
router.post("/subscribe", (req, res) => {
  const url = req.body.url;

  if (!url) {
    return res.redirect("/");
  }

  db.subscribe(url, () => {
    res.redirect("/");
  });
});

module.exports = router;
