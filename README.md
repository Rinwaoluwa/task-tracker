# Task Tracker

## Setup

```bash
# Install dependencies
npm install

# Start the development server
npx expo start
```

Then scan the QR code with **Expo Go** (iOS/Android), or press `i` for iOS simulator / `a` for Android emulator.

## Features

- ✅ Create, complete, and delete tasks
- 🔍 Filter: All / Active / Done
- 💾 Local persistence via AsyncStorage
- 🚫 Empty-input validation with shake animation
- 📱 Context-aware empty states
- ♿ Accessibility labels on all interactive elements
- ⚡ FlatList + React.memo for 60fps scrolling

## Project Structure

```
├── App.tsx                     # Main entry, composes all components
├── src/
│   ├── types/Task.ts           # Task interface, FilterStatus type
│   ├── services/storage.ts     # AsyncStorage wrapper
│   ├── hooks/useTasks.ts       # State management + persistence logic
│   └── components/
│       ├── TaskItem.tsx         # Memoized task row (toggle + delete)
│       ├── TaskInput.tsx        # Input field with validation
│       ├── FilterBar.tsx        # Filter chip bar with counts
│       └── EmptyState.tsx       # Context-aware empty list messages
```

## Libraries Used

| Library | Why |
|---------|-----|
| **Expo** | Managed workflow — zero native config, fast iteration, cross-platform |
| **TypeScript** | Type safety, better IDE support, catches bugs at compile time |
| **@react-native-async-storage/async-storage** | The community-standard local key-value store for React Native. Lightweight, well-maintained, and sufficient for persisting a small task list |

## Architecture Decisions

- **Custom hook pattern** (`useTasks`): Encapsulates all task state, CRUD operations, filtering, and persistence. Keeps the UI layer thin and focused on rendering.
- **Memoized FlatList**: `TaskItem` is wrapped in `React.memo`, `renderItem` uses `useCallback`, and `keyExtractor` uses stable IDs — not array indices.
- **No over-engineering**: No navigation library (single screen), no global state management, no testing framework. Each would add value in a larger app but is unnecessary here.

## What I'd Improve With More Time

1. **Swipe-to-delete gesture** — more natural mobile interaction than a delete button
2. **Task editing** — tap to edit an existing task title inline
3. **Drag-to-reorder** — manual task prioritization

