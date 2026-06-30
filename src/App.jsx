import { useState } from "react";
import { episodeList } from "./data";

function EpisodeDetails({ selected }) {
  if (selected === null) {
    return (
      <p className="placeholder">Please select an episode from the list.</p>
    );
  }

  return (
    <div className="episode-card">
      <h2>{selected.title}</h2>
      <p>
        <strong>Episode Number:</strong> {selected.id}
      </p>
      <p>
        <strong>Logline Description:</strong>
      </p>
      <p className="description-text">{selected.description}</p>
    </div>
  );
}

export default function App() {
  // TODO

  const [episodes, setEpisodes] = useState(episodeList);
  const [selectedEpisode, setSelectedEpisode] = useState(null);

  return (
    <div className="container">
      <header>
        <h1>DARK ECHOES!!</h1>
      </header>

      <main className="content">
        <section className="list-column">
          <h2>Episodes</h2>
          <ul>
            {episodes.map((episode) => (
              <li
                key={episode.id}
                onClick={() => setSelectedEpisode(episode)}
                className="episode-item"
              >
                {episode.title}
              </li>
            ))}
          </ul>
        </section>

        <section className="details-column">
          <h2>Episode Details</h2>
          <EpisodeDetails selected={selectedEpisode} />
        </section>
      </main>
    </div>
  );
}
