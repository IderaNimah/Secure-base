export default function Rings({ className = "" }) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="200" cy="200" r="180" fill="none" stroke="var(--color-sage)" strokeWidth="1" opacity="0.35" />
      <circle cx="200" cy="200" r="140" fill="none" stroke="var(--color-gold)" strokeWidth="1.5" opacity="0.55" />
      <circle cx="200" cy="200" r="95" fill="none" stroke="var(--color-ink)" strokeWidth="1" opacity="0.4" />
      <circle cx="200" cy="200" r="50" fill="var(--color-gold)" opacity="0.9" />
    </svg>
  );
}