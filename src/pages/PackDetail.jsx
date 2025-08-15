import React, { useContext, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import CollectionContext from "../context/CollectionContext";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer
} from "recharts";

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}
function tcgUrl(name) {
  return `https://www.tcgplayer.com/search/all/product?q=${encodeURIComponent(name || "")}`;
}

export default function PackDetail() {
  const { id } = useParams();
  const { collection } = useContext(CollectionContext);
  const pack = collection[id];

  const chartData = useMemo(() => {
    if (!pack) return [];
    return [
      { date: pack.purchaseDate || "—", value: pack.purchasePrice },
      { date: todayISO(), value: pack.currentValue },
    ];
  }, [pack]);

  if (!pack) {
    return (
      <div className="container my-4">
        <p>Pack not found.</p>
        <Link to="/" className="btn btn-link">&larr; Back to Portfolio</Link>
      </div>
    );
  }

  const perUnitNet = pack.currentValue - pack.purchasePrice;
  const strokeColor = perUnitNet >= 0 ? "#28a745" : "#dc3545";
  const fillColor = perUnitNet >= 0 ? "rgba(40,167,69,0.25)" : "rgba(220,53,69,0.25)";
  const totalGain = pack.qty * perUnitNet;

  return (
    <div className="container my-4">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
        <Link to="/" className="btn btn-link p-0">&larr; Back to Portfolio</Link>
        <a
          className="btn btn-outline-success"
          href={tcgUrl(pack.name)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Find out what your pack is worth here
        </a>
      </div>

      <h1 className="mb-3">{pack.name}</h1>

      <div className="row g-3 mb-4">
        <div className="col-6 col-md-3">
          <div className="card bg-dark text-light h-100">
            <div className="card-body">
              <div className="fw-bold">Quantity</div>
              <div>{pack.qty}</div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card bg-dark text-light h-100">
            <div className="card-body">
              <div className="fw-bold">Purchase Date</div>
              <div>{pack.purchaseDate || "—"}</div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card bg-dark text-light h-100">
            <div className="card-body">
              <div className="fw-bold">Purchase (each)</div>
              <div>${pack.purchasePrice.toFixed(2)}</div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card bg-dark text-light h-100">
            <div className="card-body">
              <div className="fw-bold">Current (each)</div>
              <div>${pack.currentValue.toFixed(2)}</div>
            </div>
          </div>
        </div>
      </div>

      <h2 className="mt-2">Value Chart</h2>
      <div style={{ width: "100%", height: 300 }}>
        <ResponsiveContainer>
          <AreaChart data={chartData}>
            <CartesianGrid stroke="#444" strokeDasharray="3 3" />
            <XAxis dataKey="date" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="value"
              stroke={strokeColor}
              fill={fillColor}
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3">
        <div className="card bg-dark text-light">
          <div className="card-body">
            <div className="fw-bold">Total Gain</div>
            <div>${totalGain.toFixed(2)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
