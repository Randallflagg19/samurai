import { TrackDetails } from "./TrackDetails";
import { TracksList } from "./TracksList";
import { useState } from "react";

export function MainPage() {
  const [trackId, setTrackId] = useState(null);

  const handleTrackSelect = (id) => {
    setTrackId(id);
  };

  return (
    <div>
      <div style={{ display: "flex", gap: "40px" }}>
        <TracksList
          selectedTrackId={trackId}
          onTrackSelect={handleTrackSelect}
        />
        <TrackDetails trackId={trackId} />
      </div>
    </div>
  );
}

// 15
