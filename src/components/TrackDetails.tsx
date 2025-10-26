import { useEffect, useState } from "react";

export function TrackDetails({ trackId }) {
  const [selectedTrack, setSelectedTrack] = useState(null);

  useEffect(() => {
    if (!trackId) {
      setSelectedTrack(null);
      return;
    }
    fetch(
      "https://musicfun.it-incubator.app/api/1.0/playlists/tracks/" + trackId,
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
  }, [trackId]);

  return (
    <div>
      <h2>Details</h2>
      {!selectedTrack && !trackId && "Track is not selected"}
      {!selectedTrack && trackId && "Loading..."}
      {selectedTrack && trackId && selectedTrack.id !== trackId && "Loading..."}
      {selectedTrack && (
        <div>
          <h3>{selectedTrack.attributes.title}</h3>
          <h4>Lyrics</h4>
          <p>{selectedTrack.attributes.lyrics ?? "No lyrics"}</p>
        </div>
      )}
    </div>
  );
}
