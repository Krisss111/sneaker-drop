import { createContext, useContext, useReducer, type ReactNode } from 'react';
import type { CartItem, Sneaker, SneakerSize, RaffleEntry } from '../types';

interface AppState {
  cart: CartItem[];
  raffleEntries: RaffleEntry[];
  notification: { message: string; type: 'success' | 'error' | 'info' } | null;
}

type Action =
  | { type: 'ADD_TO_CART'; sneaker: Sneaker; size: SneakerSize }
  | { type: 'REMOVE_FROM_CART'; sneakerId: string; sizeUs: number }
  | { type: 'CLEAR_CART' }
  | { type: 'ENTER_RAFFLE'; entry: RaffleEntry }
  | { type: 'SET_NOTIFICATION'; message: string; notifType: 'success' | 'error' | 'info' }
  | { type: 'CLEAR_NOTIFICATION' };

const initialState: AppState = {
  cart: [],
  raffleEntries: [],
  notification: null,
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existing = state.cart.find(
        i => i.sneaker.id === action.sneaker.id && i.size.us === action.size.us
      );
      if (existing) {
        return {
          ...state,
          cart: state.cart.map(i =>
            i.sneaker.id === action.sneaker.id && i.size.us === action.size.us
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        };
      }
      return { ...state, cart: [...state.cart, { sneaker: action.sneaker, size: action.size, quantity: 1 }] };
    }
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(
          i => !(i.sneaker.id === action.sneakerId && i.size.us === action.sizeUs)
        ),
      };
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'ENTER_RAFFLE':
      return { ...state, raffleEntries: [...state.raffleEntries, action.entry] };
    case 'SET_NOTIFICATION':
      return { ...state, notification: { message: action.message, type: action.notifType } };
    case 'CLEAR_NOTIFICATION':
      return { ...state, notification: null };
    default:
      return state;
  }
}

interface AppContextValue {
  state: AppState;
  addToCart: (sneaker: Sneaker, size: SneakerSize) => void;
  removeFromCart: (sneakerId: string, sizeUs: number) => void;
  clearCart: () => void;
  enterRaffle: (entry: RaffleEntry) => void;
  notify: (message: string, type?: 'success' | 'error' | 'info') => void;
  cartCount: number;
  cartTotal: number;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const addToCart = (sneaker: Sneaker, size: SneakerSize) => {
    dispatch({ type: 'ADD_TO_CART', sneaker, size });
  };
  const removeFromCart = (sneakerId: string, sizeUs: number) => {
    dispatch({ type: 'REMOVE_FROM_CART', sneakerId, sizeUs });
  };
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });
  const enterRaffle = (entry: RaffleEntry) => dispatch({ type: 'ENTER_RAFFLE', entry });
  const notify = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    dispatch({ type: 'SET_NOTIFICATION', message, notifType: type });
    setTimeout(() => dispatch({ type: 'CLEAR_NOTIFICATION' }), 3500);
  };

  const cartCount = state.cart.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = state.cart.reduce((sum, i) => sum + i.sneaker.price * i.quantity, 0);

  return (
    <AppContext.Provider value={{ state, addToCart, removeFromCart, clearCart, enterRaffle, notify, cartCount, cartTotal }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
