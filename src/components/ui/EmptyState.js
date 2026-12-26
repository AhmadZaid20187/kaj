// A white box for a page or list that has nothing in it yet
export default function EmptyState({ title, text }) {
  return (
    <div className="mt-6 rounded-2xl bg-surface px-6 py-16 text-center">
      <h2 className="font-medium">{title}</h2>
      <p className="mt-1 text-sm text-muted">{text}</p>
    </div>
  );
}
