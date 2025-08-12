import React, { useState } from "react";

export default function ProductForm({ product, onCancel, onSave }) {
  const [form, setForm] = useState({
    id: product.id || null,
    name: product.name || "",
    price: product.price || "",
    category: product.category || "",
    stock: product.stock || 0,
    description: product.description || "",
    isActive: product.isActive ?? true,
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let temp = {};
    if (!form.name) temp.name = "Name is required";
    if (!form.price || isNaN(form.price)) temp.price = "Valid price is required";
    if (!form.category) temp.category = "Category is required";
    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSave({ ...form, price: Number(form.price), stock: Number(form.stock) });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 border rounded bg-light mb-4"
    >
      <h4 className="mb-3 text-primary">
        {form.id ? "Edit Product" : "Add Product"}
      </h4>

      <div className="row g-3">
        {/* Name */}
        <div className="col-md-6">
          <label className="form-label fw-semibold">Product Name</label>
          <input
            type="text"
            name="name"
            className={`form-control ${errors.name ? "is-invalid" : ""}`}
            placeholder="Enter product name"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <div className="invalid-feedback">{errors.name}</div>}
        </div>

        {/* Price */}
        <div className="col-md-6">
          <label className="form-label fw-semibold">Price</label>
          <input
            type="number"
            name="price"
            className={`form-control ${errors.price ? "is-invalid" : ""}`}
            placeholder="Enter price"
            value={form.price}
            onChange={handleChange}
          />
          {errors.price && (
            <div className="invalid-feedback">{errors.price}</div>
          )}
        </div>

        {/* Category */}
        <div className="col-md-6">
          <label className="form-label fw-semibold">Category</label>
          <input
            type="text"
            name="category"
            className={`form-control ${errors.category ? "is-invalid" : ""}`}
            placeholder="Enter category"
            value={form.category}
            onChange={handleChange}
          />
          {errors.category && (
            <div className="invalid-feedback">{errors.category}</div>
          )}
        </div>

        {/* Stock */}
        <div className="col-md-6">
          <label className="form-label fw-semibold">Stock</label>
          <input
            type="number"
            name="stock"
            className="form-control"
            placeholder="Enter stock quantity"
            value={form.stock}
            onChange={handleChange}
          />
        </div>

        {/* Description (full width) */}
        <div className="col-12">
          <label className="form-label fw-semibold">Description</label>
          <textarea
            name="description"
            className="form-control"
            rows="3"
            placeholder="Enter description"
            value={form.description}
            onChange={handleChange}
          />
        </div>

        {/* Active Checkbox */}
        <div className="col-12">
          <div className="form-check">
            <input
              type="checkbox"
              name="isActive"
              className="form-check-input"
              id="activeCheck"
              checked={form.isActive}
              onChange={handleChange}
            />
            <label htmlFor="activeCheck" className="form-check-label">
              Active
            </label>
          </div>
        </div>

        {/* Buttons */}
        <div className="col-12 d-flex gap-2">
          <button type="submit" className="btn btn-primary">
            <i className="bi bi-save me-1"></i> Save
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="btn btn-secondary"
          >
            <i className="bi bi-x-circle me-1"></i> Cancel
          </button>
        </div>
      </div>
    </form>
  );
}
