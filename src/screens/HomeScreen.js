import React, { useMemo, useState } from 'react';
import { FlatList, RefreshControl, SafeAreaView, StyleSheet, View } from 'react-native';
import SearchBar from '../components/SearchBar';
import ItemCard from '../components/ItemCard';
import EmptyState from '../components/EmptyState';
import { useDebounce } from '../hooks/useDebounce';

const SAMPLE_ITEMS = [
  { id: '1', title: 'Profile Module', subtitle: 'User info and settings screen' },
  { id: '2', title: 'Notifications', subtitle: 'Push and in-app alerts' },
  { id: '3', title: 'Saved Bookmarks', subtitle: 'Offline cached entries' },
];

export default function HomeScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const debouncedQuery = useDebounce(query, 300);

  const filteredItems = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    if (!q) return SAMPLE_ITEMS;
    return SAMPLE_ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q)
    );
  }, [debouncedQuery]);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 600);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <SearchBar value={query} onChangeText={setQuery} placeholder="Search modules..." />
        <FlatList
          data={filteredItems}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ItemCard
              title={item.title}
              subtitle={item.subtitle}
              onPress={() => navigation.navigate('Details', { item })}
            />
          )}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
          }
          ListEmptyComponent={
            <EmptyState
              title="No matches found"
              message="Try adjusting your search query."
              actionLabel="Reset search"
              onAction={() => setQuery('')}
            />
          }
          contentContainerStyle={filteredItems.length === 0 ? styles.emptyList : undefined}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F8FAFC' },
  container: { flex: 1, paddingHorizontal: 16 },
  emptyList: { flexGrow: 1 },
});

// Revision 10: update layout spacing and typography
