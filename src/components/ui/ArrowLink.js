import Link from "next/link";

// A round link with an arrow, to the previous or next month or day. When there is
// nowhere to go it stays a link, to the page itself, so the keyboard focus isn't lost.
export default function ArrowLink({ href, label, isDisabled, children }) {
  return (
    <Link
      href={href}
      scroll={false}
      prefetch={false}
      aria-label={label}
      aria-disabled={isDisabled || undefined}
      className={`flex size-10 items-center justify-center rounded-full ${
        isDisabled ? "cursor-default text-muted opacity-40" : "hover:bg-default"
      }`}
    >
      {children}
    </Link>
  );
}
