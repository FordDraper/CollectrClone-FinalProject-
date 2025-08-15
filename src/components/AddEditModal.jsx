import React, { useState, useEffect, useContext } from "react";
import CollectionContext from "../context/CollectionContext";

function slugify(s) {
  return (s || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
    .slice(0, 40);
}
function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export default function AddEditModal({ show, pack, onClose }) {
  const { collection, dispatch } = useContext(CollectionContext);
  const isEdit = Boolean(pack && pack.id);

  const [form, setForm] = useState({
    id: "",
    name: "",
    qty: 1,
    purchasePrice: 0,
    currentValue: 0,
    purchaseDate: todayISO(),
    imageUrl: "",
  });

  useEffect(() => {
    if (pack) {
      setForm({
        id: pack.id || "",
        name: pack.name || "",
        qty: Number.isFinite(pack.qty) ? pack.qty : 1,
        purchasePrice: Number.isFinite(pack.purchasePrice) ? pack.purchasePrice : 0,
        currentValue: Number.isFinite(pack.currentValue)
          ? pack.currentValue
          : (Number.isFinite(pack.purchasePrice) ? pack.purchasePrice : 0),
        purchaseDate: pack.purchaseDate || todayISO(),
        imageUrl: pack.imageUrl || "",
      });
    } else {
      setForm({
        id: "",
        name: "",
        qty: 1,
        purchasePrice: 0,
        currentValue: 0,
        purchaseDate: todayISO(),
        imageUrl: "",
      });
    }
  }, [pack]);

  if (!show) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({
      ...f,
      [name]:
        name === "qty" || name === "purchasePrice" || name === "currentValue"
          ? Number(value)
          : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      alert("Pack name is required.");
      return;
    }
    const newId = isEdit ? form.id : `${slugify(form.name)}-${Date.now().toString(36)}`;
    if (!isEdit && collection && collection[newId]) {
      alert("This pack already exists. Try changing the name.");
      return;
    }

    const data = {
      name: form.name,
      qty: form.qty,
      purchasePrice: form.purchasePrice,
      currentValue: form.currentValue,
      purchaseDate: form.purchaseDate,
      imageUrl: form.imageUrl?.trim() || "",
    };

    dispatch({
      type: "ADD_OR_UPDATE",
      payload: { id: newId, data },
    });
    onClose();
  };

  return (
    <>
      <div className="modal-backdrop fade show" onClick={onClose} />
      <div className="modal fade show d-block" tabIndex="-1" role="dialog" aria-modal="true">
        <div className="modal-dialog">
          <form className="modal-content" onSubmit={handleSubmit}>
            <div className="modal-header">
              <h5 className="modal-title">{isEdit ? "Edit Pack" : "Add New Pack"}</h5>
              <button type="button" className="btn-close" aria-label="Close" onClick={onClose} />
            </div>

            <div className="modal-body">
              <div className="mb-3">
                <label htmlFor="name" className="form-label">Pack Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-control"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="qty" className="form-label">Quantity</label>
                <input
                  type="number"
                  id="qty"
                  name="qty"
                  className="form-control"
                  value={form.qty}
                  min="1"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="purchasePrice" className="form-label">Purchase Price (each)</label>
                <input
                  type="number"
                  id="purchasePrice"
                  name="purchasePrice"
                  className="form-control"
                  value={form.purchasePrice}
                  min="0"
                  step="0.01"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="currentValue" className="form-label">Current Value (each)</label>
                <input
                  type="number"
                  id="currentValue"
                  name="currentValue"
                  className="form-control"
                  value={form.currentValue}
                  min="0"
                  step="0.01"
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="purchaseDate" className="form-label">Purchase Date</label>
                <input
                  type="date"
                  id="purchaseDate"
                  name="purchaseDate"
                  className="form-control"
                  value={form.purchaseDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="imageUrl" className="form-label">Image URL (optional)</label>
                <input
                  type="url"
                  id="imageUrl"
                  name="imageUrl"
                  className="form-control"
                  value={form.imageUrl}
                  onChange={handleChange}
                  placeholder="https://example.com/pack.jpg"
                />
                <div className="form-text">
                  Paste a link to an image.
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {isEdit ? "Save Changes" : "Add Pack"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
