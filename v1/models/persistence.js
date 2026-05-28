const parser = require("./podcastParser");

// =========================
// Datenobjekte (aus Praktikum 8)
// =========================

class EpisodeAudio {
  constructor(url, groesse, typ) {
    this.url = url;
    this.groesse = groesse;
    this.typ = typ;
  }
}

class Episode {
  constructor(titel, beschreibung, dauer, datum, audio) {
    this.titel = titel;
    this.beschreibung = beschreibung;
    this.dauer = dauer; // Millisekunden
    this.datum = datum; // Date
    this.audio = audio;
  }

  getDauerInStundenUndMinuten() {
    const totalMinutes = Math.floor(this.dauer / 60000);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    return hours > 0 ? `${hours}h ${minutes}min` : `${minutes}min`;
  }
}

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
    this.kategorien = kategorien;
    this.letztesUpdate = letztesUpdate;
    this.episoden = [];
  }

  addEpisode(episode) {
    this.episoden.push(episode);
    this.episoden.sort((a, b) => b.datum - a.datum);
  }
}

// =========================
// Persistence
// =========================

const podcasts = [];

/**
 * Subscribes to a podcast by importing the data from the given feed URL.
 */
function subscribe(url, callback) {
  parser.parseFeed(url, (feed) => {
    const podcast = convert(url, feed);
    podcasts.push(podcast);
    if (callback) callback();
  });
}

/**
 * Converts feed data into Podcast, Episode, EpisodeAudio objects
 */
function convert(url, feed) {
  const meta = feed.meta ?? {};
  const itunes = meta.itunes ?? {};

  const imageUrl =
    meta.image?.url ||
    itunes.image ||
    "";

  const podcast = new Podcast(
    meta.title ?? "Ohne Titel",
    meta.description ?? "",
    meta.author ?? "",
    meta.owner?.name ?? "",
    meta.owner?.email ?? "",
    imageUrl,
    url,
    meta.categories ?? [],
    new Date(meta.lastBuildDate ?? Date.now())
  );

  if (feed.episodes) {
    feed.episodes.forEach((ep) => {
      const audio = ep.enclosure
        ? new EpisodeAudio(
            ep.enclosure.url,
            ep.enclosure.length,
            ep.enclosure.type
          )
        : null;

      const episode = new Episode(
        ep.title ?? "Ohne Titel",
        ep.description ?? "",
        ep.duration ? ep.duration * 1000 : 0,
        new Date(ep.pubDate ?? Date.now()),
        audio
      );

      podcast.addEpisode(episode);
    });
  }

  return podcast;
}


// Module interface
module.exports = {
  podcasts,
  subscribe
};
