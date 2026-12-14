import { createContext, useContext, useMemo, useReducer } from 'react';
import { Text } from 'react-native';

// One pure function holds every cart rule.
// cart = { [productId]: { ...product, qty } }
export function cartReducer(cart, action) {
  switch (action.type) {
    case 'added': {
      const old = cart[action.product.id];
      const qty = old ? old.qty + 1 : 1;
      return { ...cart, [action.product.id]: { ...action.product, qty } };
    }
    case 'removed': {
      const next = { ...cart };
      delete next[action.id];
      return next;
    }
    case 'cleared':
      return {};
    default:
      throw new Error('Unknown action: ' + action.type);
  }
}

export const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, {});
  // Same object until the cart changes, so readers don't render for nothing.
  const value = useMemo(() => ({ cart, dispatch }), [cart]);
  // React 19: the context itself is the provider (older code: CartContext.Provider).
  return <CartContext value={value}>{children}</CartContext>;
}

export function CartBadge() {
  const { cart } = useContext(CartContext);
  const count = Object.values(cart).reduce((sum, item) => sum + item.qty, 0);
  return <Text style={{ fontSize: 18, fontWeight: '700' }}>Cart {count}</Text>;
}
