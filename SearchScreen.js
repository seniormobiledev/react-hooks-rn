import { memo, useCallback, useContext, useMemo, useState } from 'react';
import { FlatList, Pressable, Switch, Text, TextInput, View } from 'react-native';
import { CartContext } from './cart';
import { useProductSearch } from './useProductSearch';

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [cheapFirst, setCheapFirst] = useState(false);
  const results = useProductSearch(query);
  const { dispatch } = useContext(CartContext);

  // Recompute only when new results arrive or the switch flips.
  const visible = useMemo(() => {
    const inStock = results.filter((p) => p.stock > 0);
    // filter made a new array, so sorting it is safe
    return cheapFirst ? inStock.sort((a, b) => a.price - b.price) : inStock;
  }, [results, cheapFirst]);

  // Same function object on every render, so memo(ProductRow) can skip rows.
  const onAdd = useCallback((product) => {
    dispatch({ type: 'added', product });
  }, [dispatch]);

  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Search products"
        style={{ borderWidth: 1, borderRadius: 10, padding: 12 }}
      />
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Text>Cheapest first</Text>
        <Switch value={cheapFirst} onValueChange={setCheapFirst} />
      </View>
      <FlatList
        data={visible}
        keyExtractor={(p) => String(p.id)}
        renderItem={({ item }) => <ProductRow product={item} onAdd={onAdd} />}
      />
    </View>
  );
}

const ProductRow = memo(function ProductRow({ product, onAdd }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12 }}>
      <Text style={{ flex: 1 }}>
        {product.title} · ${product.price}
      </Text>
      <Pressable onPress={() => onAdd(product)}>
        <Text style={{ fontWeight: '700' }}>Add</Text>
      </Pressable>
    </View>
  );
});
