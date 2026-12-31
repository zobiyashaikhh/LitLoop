import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Search,
  Settings2,
  X,
  BookHeart,
  Flower2,
  Moon,
  Sun,
  CloudRain,
  Sparkles,
  Heart,
} from "lucide-react";

import "./Home.css";

type RoomTheme = "rose" | "cream" | "sage" | "midnight";

interface RoomSettings {
  theme: RoomTheme;
  atmosphere: "sunny" | "rainy" | "evening";
}

const themes: { id: RoomTheme; name: string; color: string }[] = [
  { id: "rose", name: "Blush Rose", color: "#d9a5ac" },
  { id: "cream", name: "Antique Cream", color: "#d8c5a5" },
  { id: "sage", name: "Garden Sage", color: "#a7b19a" },
  { id: "midnight", name: "Midnight", color: "#777087" },
];

function Home() {
  const [settings, setSettings] = useState<RoomSettings>(() => {
    try {
      const saved = localStorage.getItem("litloop-room-settings");

      return saved
        ? JSON.parse(saved)
        : { theme: "rose", atmosphere: "sunny" };
    } catch {
      return { theme: "rose", atmosphere: "sunny" };
    }
  });

  const [customising, setCustomising] = useState(false);

  useEffect(() => {
    localStorage.setItem(
      "litloop-room-settings",
      JSON.stringify(settings)
    );
  }, [settings]);

  const updateTheme = (theme: RoomTheme) => {
    setSettings((previous) => ({ ...previous, theme }));
  };

  const updateAtmosphere = (
    atmosphere: RoomSettings["atmosphere"]
  ) => {
    setSettings((previous) => ({ ...previous, atmosphere }));
  };

  const roomStyle = {
    "--room-accent": themes.find(
      (theme) => theme.id === settings.theme
    )?.color,
  } as CSSProperties;

  return (
    <main
      className={`reading-corner theme-${settings.theme}`}
      style={roomStyle}
    >
      <header className="corner-header">
        <div>
          <span className="corner-eyebrow">
            YOUR PERSONAL LITERARY WORLD
          </span>

          <h1>Welcome to your Reading Corner</h1>

          <p>A little place for all the stories you love.</p>
        </div>

        <button
          className="customise-room-button"
          onClick={() => setCustomising(true)}
        >
          <Settings2 size={17} />
          Customise Room
        </button>
      </header>

      <section
        className={`reading-room atmosphere-${settings.atmosphere}`}
      >
        <div className="room-window">
          <div className="window-curtain curtain-left" />
          <div className="window-curtain curtain-right" />

          <div className="window-view">
            <div className="window-sun" />
            <div className="window-cloud cloud-one" />
            <div className="window-cloud cloud-two" />
            <div className="window-hills" />
          </div>

          <div className="window-divider vertical" />
          <div className="window-divider horizontal" />
        </div>

        <div className="room-wall-decoration">
          <Flower2 size={28} />
          <span>Read, dream, repeat.</span>
        </div>

        <div className="room-layout">
          <Link
            to="/bookshelf"
            className="room-object bookshelf-object"
          >
            <div className="object-label">
              <BookOpen size={15} />
              My Bookshelf
            </div>

            <div className="mini-bookcase">
              <div className="mini-shelf-row">
                <span className="mini-book pink" />
                <span className="mini-book cream" />
                <span className="mini-book burgundy" />
                <span className="mini-book sage" />
                <span className="mini-book brown" />
              </div>

              <div className="mini-shelf-row">
                <span className="mini-book burgundy" />
                <span className="mini-book sage" />
                <span className="mini-book pink" />
                <span className="mini-book brown" />
                <span className="mini-book cream" />
              </div>

              <div className="bookcase-bottom" />
            </div>

            <span className="object-hint">
              Explore your collection →
            </span>
          </Link>

          <div className="room-centre">
            <div className="room-table">
              <div className="table-decoration">
                <Flower2 size={27} />
              </div>

              <div className="table-book">
                <BookOpen size={30} />
              </div>

              <span>Today's little escape</span>

              <Link to="/discover">
                Find your next story
              </Link>
            </div>

            <div className="reading-chair">
              <div className="chair-back" />
              <div className="chair-seat" />
              <div className="chair-leg chair-leg-left" />
              <div className="chair-leg chair-leg-right" />
              <div className="chair-cushion" />
            </div>
          </div>

          <div className="room-side">
            <div className="room-journal-object">
              <div className="journal-icon">
                <BookHeart size={29} />
              </div>

              <span>My Journal</span>
              <small>Coming soon</small>
            </div>

            <div className="reading-companion">
              <div className="companion-ears">
                <span />
                <span />
              </div>

              <div className="companion-face">
                <span className="companion-eye eye-left" />
                <span className="companion-eye eye-right" />
                <span className="companion-nose" />
              </div>

              <span className="companion-name">Florence</span>
              <small>Your reading companion</small>
            </div>
          </div>
        </div>

        <div className="room-floor">
          <div className="floor-rug">
            <span>✿</span>
            <span>✧</span>
            <span>✿</span>
          </div>
        </div>
      </section>

      <section className="corner-bottom">
        <div className="corner-note">
          <Sparkles size={19} />

          <div>
            <h3>Your little literary sanctuary</h3>
            <p>Every book becomes a part of your story.</p>
          </div>
        </div>

        <Link to="/discover" className="discover-button">
          <Search size={17} />
          Discover Books
        </Link>
      </section>

      {customising && (
        <div className="customise-overlay">
          <section className="customise-panel">
            <button
              className="close-customise"
              onClick={() => setCustomising(false)}
              aria-label="Close customisation"
            >
              <X size={20} />
            </button>

            <span className="corner-eyebrow">
              MAKE YOURSELF AT HOME
            </span>

            <h2>Customise your room</h2>

            <p>
              Choose the atmosphere of your little literary world.
            </p>

            <div className="customise-section">
              <h3>Room colours</h3>

              <div className="theme-options">
                {themes.map((theme) => (
                  <button
                    key={theme.id}
                    className={`theme-option ${
                      settings.theme === theme.id ? "selected" : ""
                    }`}
                    onClick={() => updateTheme(theme.id)}
                  >
                    <span
                      className="theme-swatch"
                      style={{ background: theme.color }}
                    />

                    {theme.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="customise-section">
              <h3>Atmosphere</h3>

              <div className="atmosphere-options">
                <button
                  className={
                    settings.atmosphere === "sunny"
                      ? "selected"
                      : ""
                  }
                  onClick={() => updateAtmosphere("sunny")}
                >
                  <Sun size={20} />
                  Sunny Afternoon
                </button>

                <button
                  className={
                    settings.atmosphere === "rainy"
                      ? "selected"
                      : ""
                  }
                  onClick={() => updateAtmosphere("rainy")}
                >
                  <CloudRain size={20} />
                  Rainy Afternoon
                </button>

                <button
                  className={
                    settings.atmosphere === "evening"
                      ? "selected"
                      : ""
                  }
                  onClick={() => updateAtmosphere("evening")}
                >
                  <Moon size={20} />
                  Midnight Reading
                </button>
              </div>
            </div>

            <button
              className="save-room-button"
              onClick={() => setCustomising(false)}
            >
              Save my room
              <Heart size={16} />
            </button>
          </section>
        </div>
      )}
    </main>
  );
}

export default Home;