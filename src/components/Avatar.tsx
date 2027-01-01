const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(-2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');

/** A profile picture, or the person's initials when there is none. */
export function Avatar({ url, name, className }: { url: string; name: string; className: string }) {
  if (url) return <img src={url} alt="" className={`object-cover ${className}`} />;
  return (
    <div
      aria-hidden
      className={`flex items-center justify-center bg-red-700 font-semibold text-white ${className}`}
    >
      {initials(name)}
    </div>
  );
}
