import React, { createContext, useReducer, useEffect } from "react";
import {
  subscribeToPortfolio,
  addOrUpdatePack,
  removePack,
  addOrUpdateSold,
  removeSold,
  setCash,
} from "../services/firebase";

const CollectionContext = createContext();

const initialState = {
  packs: {},
  sold: {},
  cash: 0,
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_ALL": {
      const data = action.payload || {};
      return {
        packs: data.packs || {},
        sold: data.sold || {},
        cash: Number.isFinite(data.cash) ? data.cash : 0,
      };
    }
    case "ADD_OR_UPDATE": {
      const { id, data } = action.payload;
      addOrUpdatePack(id, data);
      return {
        ...state,
        packs: { ...state.packs, [id]: data },
      };
    }
    case "REMOVE": {
      const id = action.payload;
      removePack(id);
      const { [id]: _, ...rest } = state.packs;
      return { ...state, packs: rest };
    }
    case "MARK_SOLD": {
      const { id, soldPriceEach, soldDate } = action.payload;
      const pack = state.packs[id];
      if (!pack) return state;

      const soldItem = { ...pack, soldPriceEach, soldDate };

      addOrUpdateSold(id, soldItem);
      removePack(id);
      const newCash = (state.cash || 0) + pack.qty * soldPriceEach;

      const { [id]: removed, ...remaining } = state.packs;
      return {
        ...state,
        packs: remaining,
        sold: { ...state.sold, [id]: soldItem },
        cash: newCash,
      };
    }
    case "REMOVE_SOLD": {
      const id = action.payload;
      removeSold(id);
      const { [id]: _, ...rest } = state.sold;
      return { ...state, sold: rest };
    }
    case "UPDATE_CASH": {
      const value = Number(action.payload) || 0;
      setCash(value);
      return { ...state, cash: value };
    }
    default:
      return state;
  }
}

export function CollectionProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const unsub = subscribeToPortfolio((data) => {
      dispatch({ type: "SET_ALL", payload: data });
    });
    return () => unsub();
  }, []);

  const value = {
    collection: state.packs,
    sold: state.sold,
    cash: state.cash,
    dispatch,
  };

  return (
    <CollectionContext.Provider value={value}>
      {children}
    </CollectionContext.Provider>
  );
}

export default CollectionContext;
