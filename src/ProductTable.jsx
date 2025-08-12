import React from "react";

export default function ProductTable({ products, onEdit }) {
  return (
    <div
      className="table-responsive"
      style={{
        maxHeight: "400px", // scroll vertically if too tall
        overflowY: "auto",
      }}
    >
      <table
        className="table table-striped table-bordered align-middle"
        style={{ minWidth: "800px" }} // horizontal scroll if too narrow
      >
        <thead className="table-primary" style={{ position: "sticky", top: 0, zIndex: 2 }}>
          <tr>
            <th style={{ width: "25%" }}>Name</th>
            <th style={{ width: "15%" }}>Price</th>
            <th style={{ width: "20%" }}>Category</th>
            <th style={{ width: "10%" }}>Stock</th>
            <th style={{ width: "10%" }}>Active</th>
            <th style={{ width: "10%" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.length > 0 ? (
            products.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>₹{p.price}</td>
                <td>{p.category}</td>
                <td>{p.stock}</td>
                <td>
                  <span
                    className={`badge ${
                      p.isActive ? "bg-success" : "bg-secondary"
                    }`}
                  >
                    {p.isActive ? "Yes" : "No"}
                  </span>
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => onEdit(p)}
                    title="Edit Product"
                  >
                    <i className="bi bi-pencil-square"></i>
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center text-muted">
                No products found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
