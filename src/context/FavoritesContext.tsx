import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import type { ReactNode } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { useAuth } from "./AuthContext";

interface FavoritesContextValue {
  favoriteIds: string[];
  isFavorite: (productId: string) => boolean;
  toggleFavorite: (productId: string) => void;
}

const FavoritesContext = createContext<FavoritesContextValue | undefined>(
  undefined,
);

const GUEST_KEY = "mini-gift-shop:guest-favorites";

function readGuestFavorites(): string[] {
  try {
    const raw = localStorage.getItem(GUEST_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function writeGuestFavorites(ids: string[]) {
  try {
    localStorage.setItem(GUEST_KEY, JSON.stringify(ids));
  } catch {
    // ignore storage failures (e.g. private browsing)
  }
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  // Load favorites whenever the signed-in user changes.
  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (!user) {
        setFavoriteIds(readGuestFavorites());
        return;
      }

      try {
        const ref = doc(db, "favorites", user.uid);
        const snap = await getDoc(ref);
        if (cancelled) return;
        if (snap.exists()) {
          setFavoriteIds((snap.data().productIds as string[]) ?? []);
        } else {
          // First sign-in: carry over anything favorited as a guest.
          const guestIds = readGuestFavorites();
          setFavoriteIds(guestIds);
          await setDoc(ref, { productIds: guestIds });
        }
      } catch (err) {
        // Firestore may be unavailable (e.g. rules not configured yet) -
        // fall back to a local, per-browser list so the app still works.
        console.warn("Falling back to local favorites:", err);
        setFavoriteIds(readGuestFavorites());
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [user]);

  const persist = useCallback(
    async (ids: string[]) => {
      if (!user) {
        writeGuestFavorites(ids);
        return;
      }
      try {
        await setDoc(doc(db, "favorites", user.uid), { productIds: ids });
      } catch (err) {
        console.warn("Could not sync favorites to Firestore:", err);
        writeGuestFavorites(ids);
      }
    },
    [user],
  );

  const toggleFavorite = useCallback(
    (productId: string) => {
      setFavoriteIds((prev) => {
        const next = prev.includes(productId)
          ? prev.filter((id) => id !== productId)
          : [...prev, productId];
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const isFavorite = useCallback(
    (productId: string) => favoriteIds.includes(productId),
    [favoriteIds],
  );

  return (
    <FavoritesContext.Provider
      value={{ favoriteIds, isFavorite, toggleFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
}
