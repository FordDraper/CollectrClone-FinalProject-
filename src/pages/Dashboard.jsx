import React, { useContext, useState, useMemo } from "react";
import CollectionContext from "../context/CollectionContext";
import PackCard from "../components/PackCard";
import AddEditModal from "../components/AddEditModal";
import SellModal from "../components/SellModal";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export default function Dashboard() {
  const { collection, dispatch, cash } = useContext(CollectionContext);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("gainDesc");
  const [modalPack, setModalPack] = useState(null);
  const [sellPack, setSellPack] = useState(null);

  const packsArray = useMemo(() => {
    let arr = Object.entries(collection).map(([id, data]) => ({ id, ...data }));
    if (search) {
      arr = arr.filter((p) =>
        (p.name || "").toLowerCase().includes(search.toLowerCase())
      );
    }
    arr = arr.map((p) => ({
      ...p,
      gain: p.qty * (p.currentValue - p.purchasePrice),
    }));
    if (sortOrder === "gainDesc") {
      arr.sort((a, b) => b.gain - a.gain);
    } else if (sortOrder === "gainAsc") {
      arr.sort((a, b) => a.gain - b.gain);
    }
    return arr;
  }, [collection, search, sortOrder]);

  const totalPurchase = packsArray.reduce(
    (sum, p) => sum + p.qty * p.purchasePrice,
    0
  );
  const totalCurrent = packsArray.reduce(
    (sum, p) => sum + p.qty * p.currentValue,
    0
  );
  const net = totalCurrent - totalPurchase;

  const earliestDate = packsArray.length
    ? packsArray.map((p) => p.purchaseDate).filter(Boolean).sort()[0]
    : todayISO();

  const chartData = [
    { date: earliestDate, value: totalPurchase },
    { date: todayISO(), value: totalCurrent },
  ];

  const strokeColor = net >= 0 ? "#28a745" : "#dc3545";
  const fillColor =
    net >= 0 ? "rgba(40,167,69,0.25)" : "rgba(220,53,69,0.25)";

  const handleRemove = (pack) => {
    if (confirm(`Remove "${pack.name}"? This will delete it from your database.`)) {
      dispatch({ type: "REMOVE", payload: pack.id });
    }
  };

  const confirmSale = ({ soldPriceEach, soldDate }) => {
    dispatch({
      type: "MARK_SOLD",
      payload: {
        id: sellPack.id,
        soldPriceEach,
        soldDate,
      },
    });
    setSellPack(null);
  };

  return (
    <div className="container my-4">
      <header className="d-flex flex-wrap gap-2 justify-content-between align-items-center mb-4">
        <h1 className="m-0">Your Portfolio</h1>
        <div className="d-flex flex-wrap gap-2">
          <a
            className="btn btn-outline-success"
            href="https://www.tcgplayer.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Find out what your pack is worth here
          </a>
          <button
            className="btn btn-primary"
            onClick={() =>
              setModalPack({
                id: "",
                name: "",
                qty: 1,
                purchasePrice: 0,
                currentValue: 0,
                purchaseDate: todayISO(),
                imageUrl: "",
              })
            }
          >
            + Add Pack
          </button>
        </div>
      </header>

      <div className="row g-3 mb-3">
        <div className="col-6 col-md-3">
          <div className="card bg-dark text-light h-100">
            <div className="card-body">
              <div className="fw-bold">Total Purchase</div>
              <div>${totalPurchase.toFixed(2)}</div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card bg-dark text-light h-100">
            <div className="card-body">
              <div className="fw-bold">Total Current</div>
              <div>${totalCurrent.toFixed(2)}</div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card bg-dark text-light h-100">
            <div className="card-body">
              <div className="fw-bold">Net Gain</div>
              <div>${net.toFixed(2)}</div>
            </div>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="card bg-dark text-light h-100">
            <div className="card-body">
              <div className="fw-bold">Cash</div>
              <div>${(cash || 0).toFixed(2)}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-md-4 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Search packs…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-4 mb-2">
          <select
            className="form-select"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="gainDesc">Top Gainers</option>
            <option value="gainAsc">Top Losers</option>
          </select>
        </div>
      </div>

      {packsArray.length === 0 ? (
        <div className="card bg-dark text-light">
          <div className="card-body text-center">
            <h4 className="mb-3">No packs yet</h4>
            <p className="mb-3">Add your first pack to start tracking your portfolio.</p>
            <button
              className="btn btn-primary"
              onClick={() =>
                setModalPack({
                  id: "",
                  name: "",
                  qty: 1,
                  purchasePrice: 0,
                  currentValue: 0,
                  purchaseDate: todayISO(),
                  imageUrl: "",
                })
              }
            >
              + Add Pack
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="row">
            {packsArray.map((pack) => (
              <div key={pack.id} className="col-sm-6 col-lg-4 mb-3">
                <PackCard
                  pack={pack}
                  onEdit={() => setModalPack(pack)}
                  onRemove={() => handleRemove(pack)}
                  onSell={() => setSellPack(pack)}  
                />
              </div>
            ))}
          </div>

          <h2 className="mt-5">Portfolio Value</h2>
          <div style={{ width: "100%", height: 320 }}>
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
                  name="Total"
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      <AddEditModal
        show={modalPack !== null}
        pack={modalPack}
        onClose={() => setModalPack(null)}
      />
      <SellModal
        show={sellPack !== null}
        pack={sellPack}
        onClose={() => setSellPack(null)}
        onConfirm={confirmSale}
      />
    </div>
  );
}
