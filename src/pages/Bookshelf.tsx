import SavedBooks from "../components/SavedBooks";

function Bookshelf() {
  return (
    <SavedBooks
      storageKey="litloop-bookshelf"
      title="My Bookshelf"
      subtitle="A little home for all your literary adventures."
      emptyMessage="The stories you collect will find a home here."
    />
  );
}

export default Bookshelf;