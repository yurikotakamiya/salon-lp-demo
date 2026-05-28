import { GOOGLE_MAP_EMBED_URL } from "@/lib/site-images";

type GoogleMapProps = {
  className?: string;
  title?: string;
};

export function GoogleMap({
  className = "",
  title = "アクセスマップ（東京都庁・デモ表示）",
}: GoogleMapProps) {
  return (
    <div
      className={`relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-cream-200 sm:aspect-video sm:min-h-[320px] ${className}`}
    >
      <iframe
        src={GOOGLE_MAP_EMBED_URL}
        title={title}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 h-full w-full border-0"
      />
    </div>
  );
}
