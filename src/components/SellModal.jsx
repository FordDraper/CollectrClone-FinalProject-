import React, { useEffect, useState } from "react";

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export default function SellModal({ show, pack, onClose, onConfirm }) {
  const [form, setForm] = useState({
    soldPriceEach: 0,
    soldDate: todayISO(),
  });

  useEffect(() => {
    if (pack) {
      setForm({
        soldPriceEach: Number.isFinite(pack.currentValue) ? pack.currentValue : 0,
        soldDate: todayISO(),
      });
    }
  }, [pack]);

  if (!show) return null;

  const change = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({
      ...f,
      [name]: name === "soldPriceEach" ? Number(value) : value,
    }));
  };

  const submit = (e) => {
    e.preventDefault();
    if (!Number.isFinite(form.soldPriceEach) || form.soldPriceEach < 0) {
      alert("Enter a valid sold price (each).");
      return;
    }
    onConfirm({
      soldPriceEach: form.soldPriceEach,
      soldDate: form.soldDate,
    });
  };

  return (
    <>
      <div className="modal-backdrop fade show" onClick={onClose} />
      <div className="modal fade show d-block" tabIndex="-1" role="dialog" aria-modal="true">
        <div className="modal-dialog">
          <form className="modal-content" onSubmit={submit}>
            <div className="modal-header">
              <h5 className="modal-title">Mark as Sold</h5>
              <button type="button" className="btn-close" aria-label="Close" onClick={onClose} />
            </div>
            <div className="modal-body">
              <p className="mb-3">
                Selling: <strong>{pack?.name}</strong> (Qty: {pack?.qty})
              </p>
              <div className="mb-3">
                <label className="form-label" htmlFor="soldPriceEach">Sold Price (each)</label>
                <input
                  id="soldPriceEach"
                  name="soldPriceEach"
                  type="number"
                  className="form-control"
                  value={form.soldPriceEach}
                  min="0"
                  step="0.01"
                  onChange={change}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="soldDate">Sold Date</label>
                <input
                  id="soldDate"
                  name="soldDate"
                  type="date"
                  className="form-control"
                  value={form.soldDate}
                  onChange={change}
                  required
                />
              </div>
              <div className="alert alert-warning">
                This will add <strong>${(pack?.qty || 0 * form.soldPriceEach).toFixed?.(2)}</strong> to your cash balance and remove the pack from your active portfolio.
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary">Confirm Sale</button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
