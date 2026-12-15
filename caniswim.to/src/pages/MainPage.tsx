
import { useState } from "react";
import { Link, useOutletContext } from "react-router-dom";

interface PoolSummary {
  _id: number;
  facilityName: string;
  address: string;
  type: string;
  insStatus: string;
  insDate: string;
}

type StatusFilter = "All" | "Pass" | "Fail";

interface LayoutContext {
  searchTerm: string;
}

const poolData: PoolSummary[] = [
  {
    _id: 1,
    facilityName: "YORK RECREATION CENTRE (POOL A)",
    address: "115 BLACK CREEK DR",
    type: "Indoor Pool",
    insStatus: "Pass",
    insDate: "2026-06-04",
  },
  {
    _id: 3,
    facilityName: "YORK RECREATION CENTRE (SPA B)",
    address: "115 BLACK CREEK DR",
    type: "Indoor Pool",
    insStatus: "Fail",
    insDate: "2026-01-27",
  },
  {
    _id: 4,
    facilityName: "SAMPLE LAKESIDE POOL",
    address: "10 EXAMPLE ST",
    type: "Outdoor Pool",
    insStatus: "Pass",
    insDate: "2026-07-12",
  },
  {
    _id: 5,
    facilityName: "SAMPLE COMMUNITY WADING POOL",
    address: "25 EXAMPLE AVE",
    type: "Wading Pool",
    insStatus: "Pass",
    insDate: "2026-07-03",
  },
  {
    _id: 6,
    facilityName: "SAMPLE FITNESS CLUB SPA",
    address: "300 EXAMPLE RD",
    type: "Spa",
    insStatus: "Fail",
    insDate: "2026-05-19",
  },
];

interface PoolCardProps {
  data: PoolSummary;
  isSaved: boolean;
  onToggleSave: (id: number) => void;
}

export function PoolCard({
  data,
  isSaved,
  onToggleSave,
}: PoolCardProps) {
  return (
    <article className="card">
      <div className="card__media pool-card__media">
        <svg className="pool-card__icon" aria-hidden="true">
          <use href="#i-waves" />
        </svg>

        <button
          className={`card__save ${isSaved ? "is-saved" : ""}`}
          type="button"
          onClick={() => onToggleSave(data._id)}
          aria-pressed={isSaved}
          aria-label={`${isSaved ? "Unsave" : "Save"} ${data.facilityName}`}
        >
          <svg className="icon" aria-hidden="true">
            <use href="#i-bookmark" />
          </svg>
        </button>
      </div>

      <div className="card__body">
        <p className="card__place">
          <svg className="icon" aria-hidden="true">
            <use href="#i-pin" />
          </svg>
          Toronto · Swimming facility
        </p>

        <h3 className="card__title">{data.facilityName}</h3>

        <p className="pool-card__address">{data.address}</p>

        <div className="pool-card__details">
          <span className="pool-card__type">{data.type}</span>

          <span
            className={`pool-status ${
              data.insStatus === "Pass"
                ? "pool-status--pass"
                : "pool-status--fail"
            }`}
          >
            {data.insStatus}
          </span>
        </div>

        <hr className="divider" />

        <div className="card__foot">
          <span>Inspected {data.insDate}</span>

          <button
            type="button"
            className="pool-save-text"
            onClick={() => onToggleSave(data._id)}
          >
            {isSaved ? "★ Saved" : "☆ Save"}
          </button>
        </div>
      </div>
    </article>
  );
}

export function MainPage() {
  const { searchTerm } = useOutletContext<LayoutContext>();

  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");
  const [savedIds, setSavedIds] = useState<number[]>([]);

  const toggleSave = (id: number) => {
    setSavedIds((previous) =>
      previous.includes(id)
        ? previous.filter((savedId) => savedId !== id)
        : [...previous, id]
    );
  };

  const filteredPools = poolData.filter((pool) => {
    const matchesStatus =
      statusFilter === "All" || pool.insStatus === statusFilter;

    const search = searchTerm.toLowerCase();

    const matchesSearch =
      pool.facilityName.toLowerCase().includes(search) ||
      pool.address.toLowerCase().includes(search) ||
      pool.type.toLowerCase().includes(search);

    return matchesStatus && matchesSearch;
  });

  const passCount = poolData.filter(
    (pool) => pool.insStatus === "Pass"
  ).length;

  const failCount = poolData.filter(
    (pool) => pool.insStatus === "Fail"
  ).length;

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero__copy">
          <p className="eyebrow">TORONTO · SWIMMING SAFETY</p>

          <h1 className="hero__title">
            Can I swim today?
          </h1>

          <p className="hero__sub">
            Find swimming facilities in Toronto and check their latest
            inspection results before you go.
          </p>
        </div>

        <Link to="/map" className="btn">
          <svg className="icon" aria-hidden="true">
            <use href="#i-map" />
          </svg>
          Explore map
        </Link>
      </section>

      {/* Demo notice */}
      <div className="notice" role="note">
        <svg className="icon icon--lg" aria-hidden="true">
          <use href="#i-info" />
        </svg>

        <div className="notice__body">
          <p className="notice__title">Sample inspection data</p>
          <p className="notice__text">
            These results are illustrative sample data, not live inspection
            information. Check current public-health information before
            swimming.
          </p>
        </div>

        <span className="notice__tag">Demo</span>
      </div>

      {/* Inspection summary */}
      <section className="stats">
        <div className="stat-card">
          <span className="stat-card__label">Total facilities</span>
          <strong className="stat-card__number">{poolData.length}</strong>
        </div>

        <div className="stat-card">
          <span className="stat-card__label">Passed inspections</span>
          <strong className="stat-card__number stat-card__pass">
            {passCount}
          </strong>
        </div>

        <div className="stat-card">
          <span className="stat-card__label">Failed inspections</span>
          <strong className="stat-card__number stat-card__fail">
            {failCount}
          </strong>
        </div>

        <div className="stat-card">
          <span className="stat-card__label">Your saved facilities</span>
          <strong className="stat-card__number">{savedIds.length}</strong>
        </div>
      </section>

      {/* Inspection cards */}
      <section
        className="section"
        id="results"
        aria-labelledby="results-title"
      >
        <div className="section__head">
          <div>
            <h2 className="section__title" id="results-title">
              Recent inspections
            </h2>

            <p className="section__sub">
              Browse swimming facilities and their inspection status.
            </p>
          </div>

          <Link to="/map" className="link">
            View map
            <svg className="icon" aria-hidden="true">
              <use href="#i-arrow" />
            </svg>
          </Link>
        </div>

        {/* Status filters */}
        <div className="filters" role="group" aria-label="Filter by status">
          {(["All", "Pass", "Fail"] as StatusFilter[]).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              aria-pressed={statusFilter === status}
              className={`filter-btn ${
                statusFilter === status ? "filter-btn--active" : ""
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <p className="section__sub">
          Showing {filteredPools.length} facilities · {savedIds.length} saved
        </p>

        <div className="cards">
          {filteredPools.map((pool) => (
            <PoolCard
              key={pool._id}
              data={pool}
              isSaved={savedIds.includes(pool._id)}
              onToggleSave={toggleSave}
            />
          ))}
        </div>

        {filteredPools.length === 0 && (
          <div className="empty-state">
            No swimming facilities match your search.
          </div>
        )}

        <p className="fineprint">
          Sample data is used for demonstration. Inspection results should
          be verified against official records.
        </p>
      </section>

      {/* Swimming safety */}
      <section className="safety" id="safety">
        <div className="warnings">
          <div className="warnings__head">
            <svg className="icon icon--lg" aria-hidden="true">
              <use href="#i-warning" />
            </svg>

            <div className="warnings__titles">
              <h2 className="warnings__title">Swimming safety</h2>
              <p className="warnings__sub">
                Important information before visiting a pool
              </p>
            </div>
          </div>

          <div className="safety__message">
            <p>
              Always check the latest inspection information and follow
              posted instructions at the swimming facility.
            </p>
          </div>
        </div>

        <aside className="advice">
          <h2 className="advice__title">
            <svg className="icon icon--brand" aria-hidden="true">
              <use href="#i-shield" />
            </svg>
            Before you swim
          </h2>

          <p className="advice__text">
            Inspection information can change. Confirm current conditions
            with the relevant public-health authority before swimming.
          </p>

          <Link to="/map" className="link">
            Find a facility
            <svg className="icon" aria-hidden="true">
              <use href="#i-arrow" />
            </svg>
          </Link>
        </aside>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          CanISwim.TO · Toronto swimming safety · Sample data
        </p>

        <a href="#results" className="link">
          Back to inspections
          <svg className="icon" aria-hidden="true">
            <use href="#i-arrow" />
          </svg>
        </a>
      </footer>
    </>
  );
}
