# Expo Performance Demo

A focused React Native (Expo) + TypeScript project demonstrating practical performance optimization and clean abstractions.

## Project Structure

```
src/
├── components/
│   └── ListItem.tsx          # Memoized list item component
├── hooks/
│   └── useApi.ts            # Custom hook for API state management
├── screens/
│   └── ItemListScreen.tsx   # Main screen with optimized FlatList
├── services/
│   └── api.ts              # API service (JSONPlaceholder)
└── types/
    └── index.ts            # TypeScript type definitions
```

## Data Source

This demo fetches real user data from the [JSONPlaceholder API](https://jsonplaceholder.typicode.com/users), a free fake REST API for testing and prototyping. The user data is transformed into a simple list format displaying names, emails, and company information.

## Key Features

### 1. Custom Hook - `useApi<T>`

**Problem Solved**: Managing async API calls with consistent loading, error, and data states across components.

**Implementation**:
- Generic hook that accepts any async function
- Returns `{ data, loading, error, execute }` state
- Simple, readable implementation without retries or caching
- `execute` function is memoized with `useCallback` to prevent unnecessary re-renders

**Why This Approach**:
- Encapsulates common async patterns in a reusable way
- Type-safe with TypeScript generics
- Works with any API endpoint
- Keeps components focused on presentation logic
- Stable `execute` reference prevents infinite loops

**Usage Example**:
```typescript
const fetchData = useCallback(async () => {
  const users = await apiService.fetchUsers();
  return apiService.transformUsersToListItems(users);
}, []);

const apiState = useApi(fetchData);

// Call once on mount
useEffect(() => {
  apiState.execute();
}, [apiState.execute]);
```

### 2. Memoized List Item

**Problem Solved**: Preventing unnecessary re-renders when updating individual list items (like/unlike functionality).

**Performance Decisions**:
- `React.memo` wraps the ListItem component to prevent re-renders
- `useCallback` ensures stable `onToggleLike` function reference
- Only the affected item re-renders when liked state changes
- Other list items remain untouched, maintaining smooth performance

**Why This Approach**:
- Significant performance improvement for large lists
- Maintains smooth scrolling experience
- Follows React best practices for list optimization
- Clear separation of concerns between list and item logic

**How It Works**:
```typescript
// Parent passes stable callback
const handleToggleLike = useCallback((id: string) => {
  setItems(prevItems =>
    prevItems.map(item =>
      item.id === id ? { ...item, liked: !item.liked } : item
    )
  );
}, []);

// Child component is memoized
export const ListItem = React.memo<ListItemProps>(({ item, onToggleLike }) => {
  // Only re-renders when item or onToggleLike changes
  return (/* ... */);
});
```

### 3. Simple State Management

**Problem Solved**: Clean, straightforward loading and error handling without over-engineering.

**Implementation**:
- Direct conditional rendering for loading/error states
- Inline error handling with retry functionality
- No additional abstractions or complexity
- Clear, readable component structure

**Why This Approach**:
- Easier to understand and maintain
- No unnecessary abstractions
- Direct control over UI states
- Follows the principle of keeping things simple

### 4. FlatList Optimizations

**Performance Decisions**:
- `removeClippedSubviews={true}` - unmounts off-screen items to save memory
- `maxToRenderPerBatch={10}` - limits items rendered per batch for smoother scrolling
- `windowSize={10}` - controls viewport size multiplier
- `initialNumToRender={8}` - items rendered on initial load
- Stable `keyExtractor` and `renderItem` functions using `useCallback`

**Why These Settings**:
- Optimized for mobile performance
- Reduces memory usage for large lists
- Maintains smooth scrolling at 60fps
- Prevents unnecessary function recreations on each render

## Real-World Tradeoffs

### Chosen Patterns
- **React.memo over useMemo**: Better for component-level optimization
- **useCallback for event handlers**: Prevents child re-renders by maintaining stable references
- **Direct state handling over HOCs**: Simpler and more straightforward for this use case
- **Local state over global**: Appropriate complexity for the scope

### Avoided Patterns
- **External state management**: Unnecessary complexity (Redux, Zustand, etc.)
- **Heavy abstractions**: Kept code intentionally boring and readable
- **HOCs for simple UI states**: Direct conditional rendering is clearer
- **Over-engineering**: Focused on practical, real-world patterns

## Running the Project

```bash
cd expo-performance-demo
npm start
```

Then:
- Press `a` for Android emulator
- Press `i` for iOS simulator
- Scan QR code with Expo Go app on physical device

## Performance Monitoring

The ListItem component includes a console log to demonstrate when re-renders occur. Open your development console to see the optimization in action:

- **Initial render**: All items log "Rendering item: [id]"
- **Toggle like**: Only the affected item logs
- **Refresh**: All items re-render (expected behavior)

This demonstrates that the memoization is working correctly and preventing unnecessary renders.

## Key Takeaways

1. **useCallback is essential** for stable function references in lists
2. **React.memo prevents wasted renders** when props don't change
3. **FlatList has built-in optimizations** that should be configured
4. **Simple patterns are often best** - avoid premature abstraction
5. **TypeScript adds safety** without runtime overhead