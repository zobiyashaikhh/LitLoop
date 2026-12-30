import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BookOpen,
  Sparkles,
  Library,
  Heart,
  ArrowRight,
} from "lucide-react";

import "./Home.css";

function Home() {
  return (
    <main className="home-page">

      <section className="hero">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="hero-eyebrow">
            ✧ WELCOME TO YOUR LITTLE LITERARY WORLD ✧
          </p>

          <h1>
            Some stories stay
            <br />
            with us <em>forever.</em>
          </h1>

          <p className="hero-description">
            A little corner of the internet for readers who
            fall in love with fictional characters, collect
            beautiful stories and find pieces of themselves
            between the pages.
          </p>

          <div className="hero-actions">
            <Link to="/discover" className="primary-button">
              Discover books <ArrowRight size={16} />
            </Link>

            <Link to="/bookshelf" className="secondary-button">
              My bookshelf
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="book-illustration">
            <div className="book-cover-content">
              <Sparkles size={25} />
              <h2>The Art<br />of Reading</h2>
              <p>A LITERARY JOURNEY</p>
            </div>
          </div>

          <div className="floating-note">
            one more chapter ♡
          </div>
        </motion.div>

      </section>

      <section className="home-section">
        <p className="section-eyebrow">
          YOUR NEXT CHAPTER AWAITS
        </p>

        <h2 className="section-title">
          A world of stories, waiting for you.
        </h2>

        <div className="category-grid">

          <Link to="/discover" className="category-card">
            <Sparkles className="category-icon" size={27} />
            <h3>Discover Books</h3>
            <p>Find your next literary obsession.</p>
          </Link>

          <Link to="/bookshelf" className="category-card">
            <Library className="category-icon" size={27} />
            <h3>Your Bookshelf</h3>
            <p>A little home for your favourite stories.</p>
          </Link>

          <Link to="/wishlist" className="category-card">
            <Heart className="category-icon" size={27} />
            <h3>Dream Reads</h3>
            <p>Books you cannot wait to experience.</p>
          </Link>

        </div>
      </section>

      <section className="reading-corner">
        <BookOpen size={30} />

        <h2>Every reader has a story.</h2>

        <p>
          Discover books, collect memories and make
          every reading journey your own.
        </p>

        <Link to="/discover" className="primary-button">
          Begin exploring <ArrowRight size={16} />
        </Link>
      </section>

    </main>
  );
}

export default Home;