import React, { useState, useCallback, useEffect } from 'react';
import { View, FlatList, StyleSheet, Text, Pressable, ActivityIndicator } from 'react-native';
import { useApi } from '../hooks/useApi';
import { apiService } from '../services/api';
import { ListItem } from '../components/ListItem';
import { ListItem as ListItemType } from '../types';

/**
 * Main screen component that demonstrates:
 * - useApi hook for data fetching
 * - Memoized list items with stable callbacks
 * - Efficient FlatList rendering
 * - Simple loading/error state handling
 */
export const ItemListScreen: React.FC = () => {
  const [items, setItems] = useState<ListItemType[]>([]);
  
  // Stable API function reference
  const fetchData = useCallback(async () => {
    const users = await apiService.fetchUsers();
    return apiService.transformUsersToListItems(users);
  }, []);
  
  const apiState = useApi(fetchData);

  // Load data on mount
  useEffect(() => {
    apiState.execute();
  }, [apiState.execute]);

  // Update local state when API data changes
  useEffect(() => {
    if (apiState.data) {
      setItems(apiState.data);
    }
  }, [apiState.data]);

  const handleRefresh = useCallback(() => {
    apiState.execute();
  }, [apiState.execute]);

  // Stable callback using useCallback to prevent unnecessary re-renders
  const handleToggleLike = useCallback((id: string) => {
    setItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, liked: !item.liked } : item
      )
    );
  }, []);

  // Stable keyExtractor function
  const keyExtractor = useCallback((item: ListItemType) => item.id, []);

  // Stable renderItem function
  const renderItem = useCallback(
    ({ item }: { item: ListItemType }) => (
      <ListItem item={item} onToggleLike={handleToggleLike} />
    ),
    [handleToggleLike]
  );

  // Loading state
  if (apiState.loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  // Error state
  if (apiState.error) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Error: {apiState.error}</Text>
        <Pressable style={styles.retryButton} onPress={handleRefresh}>
          <Text style={styles.retryText}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  // Main content
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Performance Demo</Text>
        <Pressable style={styles.refreshButton} onPress={handleRefresh}>
          <Text style={styles.refreshText}>Refresh</Text>
        </Pressable>
      </View>
      
      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        windowSize={10}
        initialNumToRender={8}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  refreshButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  refreshText: {
    color: '#fff',
    fontWeight: '600',
  },
  retryButton: {
    backgroundColor: '#FF3B30',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 12,
  },
  retryText: {
    color: '#fff',
    fontWeight: '600',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  errorText: {
    fontSize: 16,
    color: '#FF3B30',
    textAlign: 'center',
  },
  listContainer: {
    paddingVertical: 8,
  },
});