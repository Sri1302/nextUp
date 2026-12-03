import { YouTubeIcon } from "./BrandIcons";

// Creators start with YouTube: the page's name, photo and @handle all come from their channel,
// so there is nothing to type.
export default function ClaimForm({ id }: { id?: string }) {
  return (
    <a className="claim-btn yt-start" href="/auth/google?intent=creator" id={id}>
      <YouTubeIcon size={16} /> Continue with YouTube <span aria-hidden>→</span>
    </a>
  );
}
