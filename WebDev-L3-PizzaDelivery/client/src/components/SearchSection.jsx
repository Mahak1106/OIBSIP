import { FaSearch, FaTimes } from "react-icons/fa";

function SearchSection({ search, setSearch }) {
  return (
    <section className="py-5 bg-light">

      <div className="container">

        <div className="text-center mb-4">

          <h2 className="fw-bold">
            🔍 Find Your Favourite Pizza
          </h2>

          <p className="text-muted">
            Search from our delicious collection of freshly prepared pizzas.
          </p>

        </div>

        <div className="row justify-content-center">

          <div className="col-lg-8 col-md-10">

            <div
              className="input-group shadow-lg"
              style={{
                borderRadius: "50px",
                overflow: "hidden",
              }}
            >

              <span className="input-group-text bg-white border-0">
                <FaSearch className="text-danger" />
              </span>

              <input
                type="text"
                className="form-control form-control-lg border-0"
                placeholder="Search your favourite pizza..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              {search && (
                <button
                  className="btn btn-light border-0"
                  onClick={() => setSearch("")}
                  title="Clear Search"
                >
                  <FaTimes className="text-secondary" />
                </button>
              )}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default SearchSection;