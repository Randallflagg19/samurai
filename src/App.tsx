import { useEffect, useState } from "react";

export function App() {
  const [selectedTrackId, setSelectedTrackId] = useState(null);
  const [selectedTrack, setSelectedTrack] = useState(null);
  const [tracks, setTracks] = useState(null);

  useEffect(() => {
    fetch("https://musicfun.it-incubator.app/api/1.0/playlists/tracks", {
      headers: {
        "api-key": "fc236a71-a8d3-4764-970a-f09dc0718018",
      },
    })
      .then((response) => response.json())
      .then((json) => {
        setTracks(json.data);
      });
  }, []);

  useEffect(() => {
    if (!selectedTrackId) return;
    fetch(
      "https://musicfun.it-incubator.app/api/1.0/playlists/tracks/" +
        selectedTrackId,
      {
        headers: {
          "api-key": "fc236a71-a8d3-4764-970a-f09dc0718018",
        },
      }
    )
      .then((response) => response.json())
      .then((json) => {
        setSelectedTrack(json.data);
      });
  }, [selectedTrackId]);

  return (
    <div>
      <h1>Musicfun</h1>
      <button
        onClick={() => {
          setSelectedTrackId(null);
          setSelectedTrack(null);
        }}
      >
        Reset selection
      </button>
      <div style={{ display: "flex", gap: "30px" }}>
        <div>
          <h2>Details</h2>
          {!selectedTrack && !selectedTrackId && "Track is not selected"}
          {!selectedTrack && selectedTrackId && "Loading..."}
          {selectedTrack &&
            selectedTrackId &&
            selectedTrack.id !== selectedTrackId &&
            "Loading..."}
          {selectedTrack && (
            <div>
              <h3>{selectedTrack.attributes.title}</h3>
              <h4>Lyrics</h4>
              <p>{selectedTrack.attributes.lyrics ?? "No lyrics"}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
