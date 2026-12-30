import SavedBooks from "../components/SavedBooks";

function Wishlist() {
  return (
    <SavedBooks
      storageKey="litloop-wishlist"
      title="Dream Reads"
      subtitle="All the stories you cannot wait to experience."
      emptyMessage="Save the books you dream of reading next."
    />
  );
}

export default Wishlist;