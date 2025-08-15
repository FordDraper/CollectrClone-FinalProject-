import React from "react";
import { Link } from "react-router-dom";

function tcgUrl(name) {
  return `https://www.tcgplayer.com/search/all/product?q=${encodeURIComponent(name || "")}`;
}

export default function PackCard({ pack, onEdit, onRemove, onSell }) {
  const gain = pack.qty * (pack.currentValue - pack.purchasePrice);

  return (
    <Link to={`/packs/${pack.id}`} className="text-decoration-none text-reset">
      <div className="card h-100">
        {pack.imageUrl ? (
          <img
            src={pack.imageUrl}
            alt={pack.name}
            className="card-img-top"
            style={{ objectFit: "cover", maxHeight: 160 }}
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
        ) : null}
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{pack.name}</h5>
          <p className="mb-1">Qty: {pack.qty}</p>
          <p className="mb-1">Purchase Date: {pack.purchaseDate || "—"}</p>
          <p className="mb-1">Bought @ ${pack.purchasePrice.toFixed(2)}</p>
          <p className="mb-1">Now @ ${pack.currentValue.toFixed(2)}</p>
          <p className="mb-3">Gain: ${gain.toFixed(2)}</p>
          <div className="mt-auto d-flex flex-wrap gap-2">
            <button
              className="btn btn-sm btn-outline-success"
              onClick={(e) => {
                e.preventDefault(); e.stopPropagation();
                window.open(tcgUrl(pack.name), "_blank", "noopener");
              }}
            >
              TCGplayer
            </button>
            <button
              className="btn btn-sm btn-outline-primary"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); onSell(); }}
            >
              Mark Sold
            </button>
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); onEdit(); }}
            >
              Edit
            </button>
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); onRemove(); }}
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
