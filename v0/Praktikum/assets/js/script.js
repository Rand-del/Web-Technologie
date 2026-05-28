
const getViewportWidth = () =>
  window.innerWidth || document.documentElement.clientWidth;

const viewportWidth = getViewportWidth();

console.log(`Die Viewport-Breite beträgt: ${viewportWidth} Pixel.`);

const screenWidth = screen.width;

if (viewportWidth < screenWidth * 0.3) {
  alert("Achtung: Die Bildschirmbreite ist sehr klein!");
}

// ===============================
// EpisodeAudio
// ===============================
class EpisodeAudio {
  constructor(url, groesse, typ) {
    this.url = url;           // URL zur Audiodatei
    this.groesse = groesse;   // Größe in Bytes
    this.typ = typ;           // Mime-Typ (z.B. audio/mpeg)
  }
}

// ===============================
// Episode
// ===============================
class Episode {
  constructor(titel, beschreibung, dauer, datum, audio) {
    this.titel = titel;
    this.beschreibung = beschreibung;
    this.dauer = dauer;       // Dauer in Millisekunden
    this.datum = datum;       // Date-Objekt
    this.audio = audio;       // EpisodeAudio-Objekt
  }

  // Dauer umrechnen in "xh ymin"
  getDauerInStundenUndMinuten() {
    const minutenGesamt = Math.floor(this.dauer / 60000);
    const stunden = Math.floor(minutenGesamt / 60);
    const minuten = minutenGesamt % 60;
    return `${stunden}h ${minuten}min`;
  }
}

// ===============================
// Podcast
// ===============================
class Podcast {
  constructor(
    titel,
    beschreibung,
    autor,
    besitzerName,
    besitzerEmail,
    bildUrl,
    feedUrl,
    kategorien,
    letztesUpdate
  ) {
    this.titel = titel;
    this.beschreibung = beschreibung;
    this.autor = autor;
    this.besitzerName = besitzerName;
    this.besitzerEmail = besitzerEmail;
    this.bildUrl = bildUrl;
    this.feedUrl = feedUrl;
    this.kategorien = kategorien;       // Array
    this.letztesUpdate = letztesUpdate; // Date
    this.episoden = [];                 // Array für Episoden
  }

  // Episode hinzufügen + automatisch sortieren (neueste zuerst)
  addEpisode(episode) {
    this.episoden.push(episode);
    this.episoden.sort((a, b) => b.datum - a.datum);
  }
}

// ===============================
// Beispieldaten – Podcasts
// ===============================

// Podcast 1
const podcast1 = new Podcast(
  "KI heute und morgen",
  "Podcast über künstliche Intelligenz",
  "Max Mustermann",
  "Rand & Yasmin",
  "info@ki-podcast.de",
  "assets/img/ki.jpg",
  "https://example.com/feed1.xml",
  ["Technology", "AI"],
  new Date(2025, 0, 15, 12, 30)
);

const audio1 = new EpisodeAudio("ep1.mp3", 5000000, "audio/mpeg");
const audio2 = new EpisodeAudio("ep2.mp3", 4200000, "audio/mpeg");

const episode1 = new Episode(
  "KI und Gesellschaft",
  "Einfluss von KI auf die Gesellschaft",
  3600000,
  new Date(2025, 0, 10, 10, 0),
  audio1
);

const episode2 = new Episode(
  "KI in der Medizin",
  "Chancen und Risiken",
  5400000,
  new Date(2025, 1, 5, 18, 0),
  audio2
);

podcast1.addEpisode(episode1);
podcast1.addEpisode(episode2);

// Podcast 2
const podcast2 = new Podcast(
  "Web Engineering",
  "Moderne Webentwicklung",
  "Lisa Beispiel",
  "FH Dortmund",
  "web@fh-dortmund.de",
  "assets/img/web.jpg",
  "https://example.com/feed2.xml",
  ["Web", "Engineering"],
  new Date(2025, 1, 1, 14, 0)
);

const audio3 = new EpisodeAudio("ep3.mp3", 3800000, "audio/mpeg");
const audio4 = new EpisodeAudio("ep4.mp3", 4100000, "audio/mpeg");

const episode3 = new Episode(
  "HTML & CSS",
  "Grundlagen des Webs",
  3000000,
  new Date(2025, 0, 20, 9, 0),
  audio3
);

const episode4 = new Episode(
  "JavaScript Basics",
  "Einführung in JS",
  2820000,
  new Date(2025, 1, 10, 16, 30),
  audio4
);

podcast2.addEpisode(episode3);
podcast2.addEpisode(episode4);

// ===============================
// Alle Podcasts in einem Array
// ===============================
const podcasts = [podcast1, podcast2];

// ===============================
// Ausgabe mit Schleifen (console.log)
// ===============================

podcasts.forEach(podcast => {
  console.log(`${podcast.titel}:`);

  podcast.episoden.forEach(episode => {
    console.log(
      `${episode.titel} (${episode.getDauerInStundenUndMinuten()})`
    );
  });

  console.log(""); 
});


const toggleBtn = document.getElementById("toggleViewBtn");
const listView = document.getElementById("listView");
const tileView = document.getElementById("tileView");


let isListView = false;

listView.style.display = "none";
tileView.style.display = "flex";
toggleBtn.textContent = "Listenansicht";

toggleBtn.addEventListener("click", () => {
  if (isListView) {
   
    listView.style.display = "none";
    tileView.style.display = "flex";
    toggleBtn.textContent = "Listenansicht";
  } else {
 
    tileView.style.display = "none";
    listView.style.display = "block";
    toggleBtn.textContent = "Kachelansicht";
  }

  isListView = !isListView;
});
