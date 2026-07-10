import { FaSearch, FaTimes } from "react-icons/fa";

function SearchBar({ search, setSearch }) {
  return (
    <div className="container">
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
          className="form-control border-0 py-3"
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
  );
}

export default SearchBar;