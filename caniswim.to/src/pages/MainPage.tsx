import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
const SAVED_KEY = "caniswim-saved-locations";

console.log("BACKEND_API_URL:", import.meta.env.BACKEND_API_URL);
const BACKEND_API =
  import.meta.env.VITE_BACKEND_API_URL || "http://localhost:8000/api";

interface Beach {
  _id: number;
  beachId: number;
  beachName: string;
  siteName: string;
  collectionDate: string;
  eColi: number | null;
  geometry: string;
}

interface Pool {
  _id: number;
  unique_id: string;
  facilityName: string;
  address: string;
  estName: string;
  type: string;
  insStatus: string;
  insDate: string;
  observation: string;
  infCategory: string;
  defDesc: string;
  infType: string;
  actionDesc: string;
  geometry: string;
}

interface BeachImage {
  thumbnailUrl?: string;
  fullImageUrl?: string;
}

type LocationItem =
  | { kind: "beach"; id: string; data: Beach }
  | { kind: "pool"; id: string; data: Pool };

function formatDate(date?: string) {
  if (!date) return "Date unavailable";

  const parsed = new Date(date + "T00:00:00");

  if (Number.isNaN(parsed.getTime())) return date;

  return parsed.toLocaleDateString("en-CA", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function getSavedLocations(): string[] {
  try {
    const saved = localStorage.getItem(SAVED_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

// Convert a beach name into the format expected by the picture API.
function getBeachImageName(name: string) {
  return name.replace(/[^a-zA-Z0-9]/g, "");
}

function useBeachImages(beaches: Beach[]) {
  const [images, setImages] = useState<Record<number, string>>({});

  useEffect(() => {
    let active = true;

    async function loadImages() {
      const results = await Promise.all(
        beaches.map(async (beach) => {
          try {
            const imageName = getBeachImageName(beach.beachName);

            const response = await fetch(
              `${BACKEND_API}/beaches/pic/${encodeURIComponent(imageName)}`,
            );

            if (!response.ok) return null;

            const result = await response.json();

            const image: BeachImage = result.result?.[0];

            return image?.thumbnailUrl
              ? ([beach._id, image.thumbnailUrl] as const)
              : null;
          } catch {
            return null;
          }
        }),
      );

      if (!active) return;

      const imageMap: Record<number, string> = {};

      results.forEach((result) => {
        if (result) {
          imageMap[result[0]] = result[1];
        }
      });

      setImages(imageMap);
    }

    if (beaches.length > 0) loadImages();

    return () => {
      active = false;
    };
  }, [beaches]);

  return images;
}

function SaveButton({
  saved,
  onClick,
}: {
  saved: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={`save-button ${saved ? "save-button--active" : ""}`}
      onClick={onClick}
      aria-label={saved ? "Remove from saved" : "Save location"}
      aria-pressed={saved}
      title={saved ? "Remove saved location" : "Save location"}
    >
      <svg viewBox="0 0 24 24" fill={saved ? "currentColor" : "none"}>
        <path
          d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-4-6 4V4.75Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

function BeachCard({
  beach,
  image,
  saved,
  onSave,
}: {
  beach: Beach;
  image?: string;
  saved: boolean;
  onSave: () => void;
}) {
  return (
    <article className="swim-card">
      <div className="swim-card__image beach-image">
        {image ? (
          <img
            src={image}
            alt={beach.beachName}
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="image-placeholder">
            <span>🌊</span>
            <small>Toronto Beach</small>
          </div>
        )}

        <span className="location-tag">
          <span className="tag-dot" />
          Beach
        </span>

        <SaveButton saved={saved} onClick={onSave} />
      </div>

      <div className="swim-card__content">
        <div className="card-location">
          <span>⌖</span>
          Toronto, Ontario
        </div>

        <h3>{beach.beachName}</h3>

        <p className="card-description">
          Swimming beach along Toronto's waterfront.
        </p>

        <div className="card-divider" />

        <div className="card-info-row">
          <div>
            <span className="info-label">Collection date</span>
            <span className="info-value">
              {formatDate(beach.collectionDate)}
            </span>
          </div>

          <div className="water-quality">
            <span className="info-label">E. coli</span>
            <span className="info-value">
              {beach.eColi == null ? "Not reported" : beach.eColi}
            </span>
          </div>
        </div>

        <div className="card-bottom">
          <span className="site-label">Site {beach.siteName || "N/A"}</span>

          <span className="card-category">Toronto Beach</span>
        </div>
      </div>
    </article>
  );
}

function PoolCard({
  pool,
  saved,
  onSave,
  onClick,
}: {
  pool: Pool;
  saved: boolean;
  onSave: () => void;
  onClick: () => void;
}) {
  const passed = pool.insStatus?.toLowerCase() === "pass";
  const failed = pool.insStatus?.toLowerCase() === "fail";

  return (
    <article
      className="swim-card"
      onClick={onClick}
      role="link"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick();
        }
      }}
    >
      <div className="swim-card__image pool-image">
        <div className="pool-image__decoration">
          <span>〰</span>
          <span>〰</span>
          <span>〰</span>
        </div>

        <span className="location-tag">
          <span className="tag-dot" />
          Swimming facility
        </span>

        <div onClick={(event) => event.stopPropagation()}>
          <SaveButton saved={saved} onClick={onSave} />
        </div>

        <span className="pool-image__icon">🏊</span>
      </div>

      <div className="swim-card__content">
        <div className="card-location">
          <span>⌖</span>
          Toronto, Ontario
        </div>

        <h3>{pool.estName || pool.facilityName}</h3>

        <p className="card-description">
          {pool.address || "Address unavailable"}
        </p>

        <div className="card-divider" />

        <div className="pool-details">
          <span className="pool-type">{pool.type || "Pool"}</span>

          <span
            className={`inspection-status ${
              passed
                ? "inspection-status--pass"
                : failed
                  ? "inspection-status--fail"
                  : "inspection-status--unknown"
            }`}
          >
            <span className="status-dot" />
            {pool.insStatus || "Unknown"}
          </span>
        </div>

        <div className="card-bottom">
          <span className="site-label">
            Inspected {formatDate(pool.insDate)}
          </span>

          <span className="card-category">Toronto Pool</span>
        </div>
      </div>
    </article>
  );
}

function CategoryColumn({
  title,
  subtitle,
  icon,
  count,
  children,
  emptyMessage,
}: {
  title: string;
  subtitle: string;
  icon: string;
  count: number;
  children: React.ReactNode;
  emptyMessage: string;
}) {
  return (
    <section className="category-column">
      <div className="category-header">
        <div className="category-header__top">
          <div className="category-icon">{icon}</div>
          <span className="category-count">{count} locations</span>
        </div>

        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>

      <div className="category-list">
        {count > 0 ? (
          children
        ) : (
          <div className="category-empty">
            <span>🌊</span>
            <p>{emptyMessage}</p>
          </div>
        )}
      </div>
    </section>
  );
}

export function MainPage() {
  const navigate = useNavigate();
  const [beaches, setBeaches] = useState<Beach[]>([]);
  const [pools, setPools] = useState<Pool[]>([]);

  const [savedIds, setSavedIds] = useState<string[]>(getSavedLocations);
  const [searchTerm, setSearchTerm] = useState("");
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const images = useBeachImages(beaches);

  useEffect(() => {
    localStorage.setItem(SAVED_KEY, JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchLocations() {
      try {
        setLoading(true);
        setError("");

        const [beachResponse, poolResponse] = await Promise.all([
          fetch(`${BACKEND_API}/beaches`, { signal: controller.signal }),
          fetch(`${BACKEND_API}/pools`, { signal: controller.signal }),
        ]);

        if (!beachResponse.ok || !poolResponse.ok) {
          throw new Error("Unable to load swimming locations.");
        }

        const [beachData, poolData] = await Promise.all([
          beachResponse.json(),
          poolResponse.json(),
        ]);

        if (!Array.isArray(beachData) || !Array.isArray(poolData)) {
          throw new Error("Unexpected API response format.");
        }

        setBeaches(beachData);
        setPools(poolData);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while loading locations.",
        );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchLocations();

    return () => controller.abort();
  }, []);

  const toggleSave = (id: string) => {
    setSavedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
  };

  const allLocations = useMemo<LocationItem[]>(
    () => [
      ...beaches.map((data) => ({
        kind: "beach" as const,
        id: `beach-${data._id}`,
        data,
      })),
      ...pools.map((data) => ({
        kind: "pool" as const,
        id: `pool-${data._id}`,
        data,
      })),
    ],
    [beaches, pools],
  );

  const filteredLocations = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return allLocations.filter((location) => {
      const matchesSaved = !showSavedOnly || savedIds.includes(location.id);

      const searchableText =
        location.kind === "beach"
          ? `${location.data.beachName} ${location.data.siteName}`
          : `${location.data.facilityName} ${location.data.estName} ${location.data.address} ${location.data.type}`;

      const matchesSearch = searchableText.toLowerCase().includes(query);

      return matchesSaved && matchesSearch;
    });
  }, [allLocations, searchTerm, showSavedOnly, savedIds]);

  const filteredBeaches = filteredLocations.filter(
    (item) => item.kind === "beach",
  );

  const poolItems = filteredLocations.filter(
    (item): item is Extract<LocationItem, { kind: "pool" }> =>
      item.kind === "pool",
  );

  const indoorPools = poolItems.filter((item) =>
    item.data.type?.toLowerCase().includes("indoor"),
  );

  const outdoorPools = poolItems.filter((item) =>
    item.data.type?.toLowerCase().includes("outdoor"),
  );

  const otherPools = poolItems.filter(
    (item) =>
      !item.data.type?.toLowerCase().includes("indoor") &&
      !item.data.type?.toLowerCase().includes("outdoor"),
  );

  const renderBeach = (item: Extract<LocationItem, { kind: "beach" }>) => (
    <BeachCard
      key={item.id}
      beach={item.data}
      image={images[item.data._id]}
      saved={savedIds.includes(item.id)}
      onSave={() => toggleSave(item.id)}
    />
  );

  const renderPool = (item: Extract<LocationItem, { kind: "pool" }>) => (
    <PoolCard
      key={item.id}
      pool={item.data}
      saved={savedIds.includes(item.id)}
      onSave={() => toggleSave(item.id)}
      onClick={() => navigate(`/location/${item.data.type}/${item.data._id}`)}
    />
  );

  return (
    <main className="directory-page">
      {/* Hero */}
      <section className="directory-hero">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow__dot" />
            TORONTO SWIMMING DIRECTORY
          </div>

          <h1>
            Find your next
            <br />
            <span>place to swim.</span>
          </h1>

          <p>
            Explore Toronto's beaches and swimming facilities. Discover
            locations, check inspection information, and save your favourite
            places.
          </p>

          <div className="hero-stats">
            <div>
              <strong>{beaches.length + pools.length}</strong>
              <span>Total locations</span>
            </div>

            <div>
              <strong>{beaches.length}</strong>
              <span>Beaches</span>
            </div>

            <div>
              <strong>{pools.length}</strong>
              <span>Swimming facilities</span>
            </div>
          </div>
        </div>

        <div className="hero-decoration" aria-hidden="true">
          <div className="hero-circle hero-circle--one" />
          <div className="hero-circle hero-circle--two" />
          <span className="hero-wave">〰</span>
          <span className="hero-wave hero-wave--two">〰</span>
          <span className="hero-decoration__text">SWIM SAFE.</span>
        </div>
      </section>

      {/* Search and saved controls */}
      <section className="directory-toolbar">
        <div className="toolbar-heading">
          <div>
            <span className="toolbar-eyebrow">EXPLORE</span>
            <h2>Swimming locations</h2>
            <p>Browse by facility category.</p>
          </div>
        </div>

        <div className="toolbar-controls">
          <label className="search-box">
            <svg viewBox="0 0 24 24" fill="none">
              <circle
                cx="10.8"
                cy="10.8"
                r="6.8"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="m16 16 5 5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>

            <input
              type="search"
              placeholder="Search beaches, pools..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />

            {searchTerm && (
              <button
                type="button"
                className="search-clear"
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </label>

          <button
            type="button"
            className={`saved-filter ${showSavedOnly ? "saved-filter--active" : ""}`}
            onClick={() => setShowSavedOnly((previous) => !previous)}
            aria-pressed={showSavedOnly}
          >
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-4-6 4V4.75Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
            Saved
            <span>{savedIds.length}</span>
          </button>
        </div>
      </section>

      {/* Notice */}
      <div className="directory-notice">
        <span className="notice-icon">ⓘ</span>
        <p>
          <strong>Swimming safety matters.</strong> Inspection records and
          water-quality information may change. Always verify current conditions
          before swimming.
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="directory-error" role="alert">
          <strong>Unable to connect to the server</strong>
          <p>{error}</p>
          <button type="button" onClick={() => window.location.reload()}>
            Try again
          </button>
        </div>
      )}

      {/* Loading */}
      {loading ? (
        <div className="directory-loading">
          <div className="loading-spinner" />
          <p>Discovering swimming locations...</p>
        </div>
      ) : (
        <>
          <div className="results-heading">
            <span>
              Showing <strong>{filteredLocations.length}</strong> locations
            </span>
            {showSavedOnly && (
              <span className="saved-indicator">Saved locations only</span>
            )}
          </div>

          {/* Four category columns */}
          <section className="category-grid">
            <CategoryColumn
              title="Beaches"
              subtitle="Toronto waterfront"
              icon="🌊"
              count={filteredBeaches.length}
              emptyMessage="No beaches found."
            >
              {filteredBeaches.map(renderBeach)}
            </CategoryColumn>

            <CategoryColumn
              title="Indoor Pools"
              subtitle="Year-round swimming"
              icon="🏊"
              count={indoorPools.length}
              emptyMessage="No indoor pools found."
            >
              {indoorPools.map(renderPool)}
            </CategoryColumn>

            <CategoryColumn
              title="Outdoor Pools"
              subtitle="Open-air swimming"
              icon="☀️"
              count={outdoorPools.length}
              emptyMessage="No outdoor pools found."
            >
              {outdoorPools.map(renderPool)}
            </CategoryColumn>

            <CategoryColumn
              title="Local Events"
              subtitle="Community swimming activities"
              icon="💧"
              count={otherPools.length}
              emptyMessage="No other facilities found."
            >
              {otherPools.map(renderPool)}
            </CategoryColumn>
          </section>

          {filteredLocations.length === 0 && (
            <div className="global-empty">
              <span>🔎</span>
              <h3>No locations found</h3>
              <p>Try a different search or browse all swimming locations.</p>

              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setShowSavedOnly(false);
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </>
      )}
    </main>
  );
}
