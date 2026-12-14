import { View } from 'react-native';
import { CartBadge, CartProvider } from './cart';
import SearchScreen from './SearchScreen';

export default function App() {
  return (
    <CartProvider>
      <View style={{ flex: 1, paddingTop: 60 }}>
        <View style={{ alignItems: 'flex-end', paddingHorizontal: 16 }}>
          <CartBadge />
        </View>
        <SearchScreen />
      </View>
    </CartProvider>
  );
}
