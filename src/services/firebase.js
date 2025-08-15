import { initializeApp } from "firebase/app";
import {
  getDatabase,
  ref,
  onValue,
  set,
  remove,
} from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAIbnphmXrwVH5JqpYiw_pPPZJvhzD2FbI",
  authDomain: "collectr-clone.firebaseapp.com",
  databaseURL: "https://collectr-clone-default-rtdb.firebaseio.com",
  projectId: "collectr-clone",
  storageBucket: "collectr-clone.appspot.com",
  messagingSenderId: "88524592026",
  appId: "1:88524592026:web:0afeb23be530dfbaa4e023"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export const packsRef = () => ref(db, "packs");
export const packRef  = (id) => ref(db, `packs/${id}`);
export const soldRef  = () => ref(db, "sold");
export const soldItemRef  = (id) => ref(db, `sold/${id}`);
export const cashRef  = () => ref(db, "cash");

export function subscribeToPortfolio(callback) {
  return onValue(ref(db, "/"), (snapshot) => {
    callback(snapshot.val() || {});
  });
}

export function addOrUpdatePack(id, data) {
  return set(packRef(id), data);
}
export function removePack(id) {
  return remove(packRef(id));
}

export function addOrUpdateSold(id, data) {
  return set(soldItemRef(id), data);
}
export function removeSold(id) {
  return remove(soldItemRef(id));
}

export function setCash(value) {
  return set(cashRef(), value);
}
