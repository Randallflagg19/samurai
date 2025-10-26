import { useEffect, useState } from "react";
import { TrackItem } from "./TrackItem";

export function TracksList({ selectedTrackId, onTrackSelect }) {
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

  if (!tracks) {
    return <div>Loading...</div>;
  }

  if (tracks.length === 0) {
    return <div>No tracks found</div>;
  }

  const handleResetClick = () => {
    onTrackSelect?.(null);
  };

  const handleClick = (trackId) => {
    onTrackSelect?.(trackId);
  };

  return (
    <div>
      <button onClick={handleResetClick}>Reset</button>
      <ul>
        {tracks.map((track) => {
          return (
            <TrackItem
              key={track.id}
              track={track}
              isSelected={track.id === selectedTrackId}
              onSelect={handleClick}
            />
          );
        })}
      </ul>
    </div>
  );
}
