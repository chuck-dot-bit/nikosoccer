import { videoSlots, type VideoSlot } from "@/lib/video";

function VideoCard({ slot }: { slot: VideoSlot }) {
  const vertical = slot.kind === "short";
  return (
    <article className={`video-card${vertical ? " video-card-short" : ""}`}>
      <div className={`video-frame${vertical ? " video-frame-short" : ""}`}>
        {slot.youtubeId ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${slot.youtubeId}`}
            title={slot.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="video-placeholder">
            <p className="kicker">{slot.kind === "short" ? "YouTube Shorts" : "Avatar presenter"}</p>
            <p>Embed slot ready</p>
          </div>
        )}
      </div>
      <h2>{slot.title}</h2>
      <p>{slot.description}</p>
    </article>
  );
}

export function VideoGrid({ kind }: { kind?: VideoSlot["kind"] }) {
  const slots = kind ? videoSlots.filter((slot) => slot.kind === kind) : videoSlots;
  return (
    <div className="video-grid">
      {slots.map((slot) => (
        <VideoCard key={slot.id} slot={slot} />
      ))}
    </div>
  );
}
