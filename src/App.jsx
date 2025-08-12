import React, { useState, useEffect, useMemo } from "react";
import productData from "./products.json";
import ProductTable from "./ProductTable";
import ProductCards from "./ProductCards";
import ProductForm from "./ProductForm";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";

export default function App() {
  const [products, setProducts] = useState(productData);
  const [view, setView] = useState("list");
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [editingProduct, setEditingProduct] = useState(null);
  const itemsPerPage = 8;

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [products, debouncedSearch]);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage]);

  const handleSaveProduct = (product) => {
    if (product.id) {
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, ...product } : p))
      );
    } else {
      setProducts((prev) => [
        ...prev,
        {
          ...product,
          id: prev.length + 1,
          createdAt: new Date().toISOString(),
          isActive: true,
        },
      ]);
    }
    setEditingProduct(null);
  };

  return (
    <div className="container-fluid bg-light py-2">
      <div className="container bg-white p-4 rounded shadow-sm">
        <h2 className="mb-4 text-primary">
          <i className="bi bi-box-seam-fill me-2"></i>
          Product Management
        </h2>
        <div className="row g-2 mb-3 align-items-center">
          <div className="col-md" style={{ maxWidth: "400px" }}>
            <input
              type="text"
              className="form-control"
              placeholder="Search product..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="col-md-auto d-flex flex-wrap gap-2 ms-auto">
            {/* View toggle */}
            <div className="btn-group" role="group">
              <button
                className={`btn btn-outline-primary ${
                  view === "list" ? "active" : ""
                }`}
                onClick={() => setView("list")}
              >
                <i className="bi bi-list-ul"></i> List
              </button>
              <button
                className={`btn btn-outline-primary ${
                  view === "card" ? "active" : ""
                }`}
                onClick={() => setView("card")}
              >
                <i className="bi bi-grid-fill"></i> Card
              </button>
            </div>

            {/* Add Product button */}
            <button
              className="btn btn-success"
              onClick={() => setEditingProduct({})}
            >
              <i className="bi bi-plus-circle"></i> Add Product
            </button>
          </div>
        </div>
        {editingProduct && (
          <div className="mb-4">
            <ProductForm
              product={editingProduct}
              onCancel={() => setEditingProduct(null)}
              onSave={handleSaveProduct}
            />
          </div>
        )}
        {view === "list" ? (
          <ProductTable
            products={paginatedProducts}
            onEdit={setEditingProduct}
          />
        ) : (
          <ProductCards
            products={paginatedProducts}
            onEdit={setEditingProduct}
          />
        )}
        <nav className="mt-3">
          <ul className="pagination justify-content-center">
            <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
              <button
                className="page-link"
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              >
                <i className="bi bi-chevron-left"></i>
              </button>
            </li>
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((page) => {
                if (totalPages <= 5) return true;
                if (page === 1 || page === totalPages) return true;
                if (page >= currentPage - 1 && page <= currentPage + 1)
                  return true;
                return false;
              })
              .map((page, idx, arr) => {
                const isEllipsis = idx > 0 && arr[idx] - arr[idx - 1] > 1;
                return isEllipsis ? (
                  <li key={`ellipsis-${page}`} className="page-item disabled">
                    <span className="page-link">…</span>
                  </li>
                ) : (
                  <li
                    key={page}
                    className={`page-item ${
                      currentPage === page ? "active" : ""
                    }`}
                  >
                    <button
                      className="page-link"
                      onClick={() => setCurrentPage(page)}
                    >
                      {page}
                    </button>
                  </li>
                );
              })}

            {/* Next button */}
            <li
              className={`page-item ${
                currentPage === totalPages ? "disabled" : ""
              }`}
            >
              <button
                className="page-link"
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
              >
                <i className="bi bi-chevron-right"></i>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
