
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Discover from "./pages/Discover";
import Bookshelf from "./pages/Bookshelf";
import Wishlist from "./pages/Wishlist";
import BookDetails from "./pages/BookDetails";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/bookshelf" element={<Bookshelf />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/book" element={<BookDetails />} />
      </Routes>
    </>
  );
}

export default App;
