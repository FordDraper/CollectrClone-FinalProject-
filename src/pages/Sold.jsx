import React, { useContext, useMemo, useState } from "react";
import CollectionContext from "../context/CollectionContext";

export default function Sold() {
  const { sold, cash, dispatch } = useContext(CollectionContext);
  const [cashInput, setCashInput] = useState(cash ?? 0);

  const soldArray = useMemo(
    () => Object.entries(sold || {}).map(([id, data]) => ({ id, ...data })),
    [sold]
  );

  const proceeds = soldArray.reduce(
    (sum, s) => sum + s.qty * (s.soldPriceEach || 0),
    0
  );
  const cost = soldArray.reduce(
    (sum, s) => sum + s.qty * (s.purchasePrice || 0),
    0
  );
  const realized = proceeds - cost;

  const saveCash = () => {
    const n = Number(cashInput);
    if (!Number.isFinite(n) || n < 0) {
      alert("Enter a valid non-negative cash amount.");
      return;
    }
    dispatch({ type: "UPDATE_CASH", payload: n });
  };

  const removeSoldItem = (item) => {
    if (
      confirm(
        `Remove "${item.name}" from Sold? This only deletes the record and does not change your cash.`
      )
    ) {
      dispatch({ type: "REMOVE_SOLD", payload: item.id });
    }
  };

  return (
    <div className="container my-4">
      <h1>Sold</h1>

      <div className="row g-3 my-3">
        <div className="col-6 col-md-3">
          <div className="card bg-dark text-light h-100">
            <div className="card-body">
              <div className="fw-bold">Proceeds</div>
              <div>${proceeds.toFixed(2)}</div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card bg-dark text-light h-100">
            <div className="card-body">
              <div className="fw-bold">Cost Basis</div>
              <div>${cost.toFixed(2)}</div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card bg-dark text-light h-100">
            <div className="card-body">
              <div className="fw-bold">Realized Gain</div>
              <div>${realized.toFixed(2)}</div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card bg-dark text-light h-100">
            <div className="card-body">
              <div className="fw-bold d-flex align-items-center justify-content-between">
                <span>Cash</span>
                <button
                  className="btn btn-sm btn-outline-light"
                  onClick={saveCash}
                >
                  Save
                </button>
              </div>
              <input
                type="number"
                min="0"
                step="0.01"
                className="form-control mt-2"
                value={cashInput}
                onChange={(e) => setCashInput(e.target.value)}
              />
              <div className="form-text text-light mt-1">
                Current: ${Number(cash || 0).toFixed(2)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {soldArray.length === 0 ? (
        <div className="card bg-dark text-light">
          <div className="card-body text-center">
            <p>No sold items yet.</p>
          </div>
        </div>
      ) : (
        <div className="row">
          {soldArray.map((s) => {
            const totalProceeds = s.qty * (s.soldPriceEach || 0);
            const totalCost = s.qty * (s.purchasePrice || 0);
            const rg = totalProceeds - totalCost;
            return (
              <div key={s.id} className="col-sm-6 col-lg-4 mb-3">
                <div className="card h-100 bg-dark text-light">
                  {s.imageUrl ? (
                    <img
                      src={s.imageUrl}
                      alt={s.name}
                      className="card-img-top"
                      style={{ objectFit: "cover", maxHeight: 160 }}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  ) : null}
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{s.name}</h5>
                    <p className="mb-1">Qty: {s.qty}</p>
                    <p className="mb-1">Sold Date: {s.soldDate || "—"}</p>
                    <p className="mb-1">
                      Sold @ ${Number(s.soldPriceEach || 0).toFixed(2)} (each)
                    </p>
                    <p className="mb-1">
                      Proceeds: ${totalProceeds.toFixed(2)}
                    </p>
                    <p className="mb-3">Realized Gain: ${rg.toFixed(2)}</p>
                    <div className="mt-auto">
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => removeSoldItem(s)}
                      >
                        Remove from Sold
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
