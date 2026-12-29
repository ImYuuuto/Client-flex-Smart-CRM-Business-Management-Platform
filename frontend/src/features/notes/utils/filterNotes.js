export const filterNotes = (notes, filters) => {
  const search = filters.search.trim().toLowerCase();

  return notes.filter((note) =>
    [note.title, note.content, note.customer_name].some((value) =>
      (value ?? "").toLowerCase().includes(search)) &&
    (!filters.customer_id || String(note.customer_id) === filters.customer_id),
  );
};
