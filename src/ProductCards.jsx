import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function ProductCards({ products, onEdit }) {
  return (
    <div className="row g-3">
      {products.length > 0 ? (
        products.map((p) => (
          <div className="col-sm-6 col-md-4 col-lg-3" key={p.id}>
            <div
              className="card h-100 border bg-white shadow-sm hover-card"
              style={{
                transition: "transform 0.2s ease, box-shadow 0.2s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow =
                  "0 6px 15px rgba(0, 0, 0, 0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "";
              }}
            >
              <div className="card-body d-flex flex-column">
                <h5 className="card-title text-primary fw-semibold mb-2">
                  {p.name}
                </h5>
                <p className="mb-1">
                  <i className="bi bi-currency-rupee me-1"></i>
                  <strong>{p.price}</strong>
                </p>
                <p className="text-muted mb-1">
                  <i className="bi bi-tag me-1"></i>
                  {p.category}
                </p>
                <p className="mb-1">
                  <i className="bi bi-box2 me-1"></i>
                  Stock: {p.stock}
                </p>
                <p
                  className={`fw-bold mb-2 ${
                    p.isActive ? "text-success" : "text-danger"
                  }`}
                >
                  <i
                    className={`bi ${
                      p.isActive ? "bi-check-circle" : "bi-x-circle"
                    } me-1`}
                  ></i>
                  {p.isActive ? "Active" : "Inactive"}
                </p>
                <div className="mt-auto">
                  <button
                    className="btn btn-outline-primary btn-sm w-100"
                    onClick={() => onEdit(p)}
                  >
                    <i className="bi bi-pencil me-1"></i>
                    Edit
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="col-12 text-center text-muted">
          <i className="bi bi-inbox fs-3"></i>
          <p>No products found.</p>
        </div>
      )}
    </div>
  );
}
