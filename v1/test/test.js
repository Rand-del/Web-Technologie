const http = require("http");
const db = require("../models/persistence");

// =========================
// Testdaten beim Start importieren
// =========================

// Importiert nacheinander die Feeds der Podcasts
// "Syntax" und "Working Draft"
db.subscribe("https://feeds.megaphone.fm/FSI1483080183", () => {
  db.subscribe("https://workingdraft.de/feed/", () => {
    console.log("Podcasts importiert.");
  });
});

// =========================
// Webserver
// =========================

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });

  const html = `
    <!DOCTYPE html>
    <html lang="de">
    <head>
      <meta charset="UTF-8">
      <title>Podcast App Test</title>
    </head>
    <body>
      <h1>Abonnierte Podcasts</h1>

      ${db.podcasts.map(podcast => `
        <section>
          <h2>${podcast.titel}</h2>
          <p>${podcast.beschreibung}</p>

      ${podcast.bildUrl
  ? `<img src="${podcast.bildUrl}" alt="${podcast.titel}" width="150">`
  : "<p><em>Keine Bild vorhanden</em></p>"
}

          <ul>
            ${podcast.episoden.map(ep => `
              <li>${ep.titel}</li>
            `).join("")}
          </ul>

          <hr>
        </section>
      `).join("")}
    </body>
    </html>
  `;

  res.end(html);
});

server.listen(3000, () => {
  console.log("Server läuft auf http://localhost:3000");
});
