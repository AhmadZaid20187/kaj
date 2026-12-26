// A white box with a heading
export default function Panel({ title, description, children }) {
  return (
    <section className="min-w-0 rounded-2xl bg-surface p-4 sm:p-5">
      <h2 className="font-medium">{title}</h2>
      <p className="text-sm text-muted">{description}</p>
      {children && <div className="mt-4">{children}</div>}
    </section>
  );
}
