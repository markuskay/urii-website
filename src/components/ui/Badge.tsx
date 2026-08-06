/**
 * Badge: a small bordered pill used as a section label throughout the site
 * (e.g. "OUR WORK", "DONATE"). Simple and consistent, no extra content.
 */
export default function Badge({ word, index }: { word: string; index?: string }) {
  return (
    <div className="badge mb-6">
      <span className="badge-word">{word}</span>
      {index && <span className="opacity-60">{index}</span>}
    </div>
  );
}
