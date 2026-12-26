// A sentence with a link, or another element, somewhere in it. The text has {link} where the link goes,
// because that is a different place in Bangla.
export default function TextWithLink({ text, children }) {
  const [before, after] = text.split("{link}");
  return (
    <>
      {before}
      {children}
      {after}
    </>
  );
}
