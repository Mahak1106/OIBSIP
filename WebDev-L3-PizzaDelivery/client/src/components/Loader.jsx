function Loader() {
  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center"
      style={{
        minHeight: "70vh",
      }}
    >
      <div
        className="spinner-border text-danger"
        role="status"
        style={{
          width: "4rem",
          height: "4rem",
        }}
      >
        <span className="visually-hidden">
          Loading...
        </span>
      </div>

      <h5
        className="mt-4 text-muted fw-semibold"
      >
        Loading delicious pizzas...
      </h5>

      <p className="text-secondary">
        Please wait a moment.
      </p>
    </div>
  );
}

export default Loader;