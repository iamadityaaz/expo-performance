import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { ListItem as ListItemType } from '../types';

interface ListItemProps {
  item: ListItemType;
  onToggleLike: (id: string) => void;
}

/**
 * Memoized list item component to prevent unnecessary re-renders
 * Only re-renders when its own props change, not when other items update
 */
export const ListItem = React.memo<ListItemProps>(({ item, onToggleLike }) => {
  console.log(`Rendering item: ${item.id}`); // For demonstration purposes

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
      <Pressable
        style={[styles.likeButton, item.liked && styles.likeButtonActive]}
        onPress={() => onToggleLike(item.id)}
      >
        <Text style={[styles.likeText, item.liked && styles.likeTextActive]}>
          {item.liked ? '❤️' : '🤍'}
        </Text>
      </Pressable>
    </View>
  );
});

ListItem.displayName = 'ListItem';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#fff',
    marginVertical: 4,
    marginHorizontal: 16,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  content: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#666',
  },
  likeButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 40,
    minHeight: 40,
  },
  likeButtonActive: {
    backgroundColor: '#ffe6e6',
  },
  likeText: {
    fontSize: 18,
  },
  likeTextActive: {
    fontSize: 18,
  },
});