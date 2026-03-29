export default function TagsDisplay({ tags }) {
  if (!tags || tags.length === 0) {
    return <p className="text-sm text-stone-300 italic">No tags added yet.</p>;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="inline-block bg-indigo-50 text-indigo-800 text-xs font-semibold px-3 py-1.5 rounded-lg border border-indigo-100"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}
