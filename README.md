# Todo App - React Native Tutorial

A comprehensive Todo application built with React Native and TypeScript, perfect for beginners learning mobile app development.

## 🎯 What You'll Learn

This Todo app teaches you essential React Native concepts:

- **Component Structure**: How to organize React Native components
- **State Management**: Using React hooks (useState, useEffect) 
- **Local Storage**: Persisting data with AsyncStorage
- **User Interface**: Creating beautiful and responsive layouts
- **User Interactions**: Handling touch events and user input
- **Lists**: Efficiently rendering lists with FlatList
- **TypeScript**: Type safety in React Native applications

## 🚀 Features

### Core Functionality
- ✅ Add new todo items
- ✅ Mark todos as complete/incomplete  
- ✅ Delete todo items
- ✅ Filter todos (All, Active, Completed)
- ✅ Persistent storage (data survives app restarts)

### User Experience
- 🎨 Clean, modern Material Design interface
- 📱 Responsive design that works on all screen sizes
- ⚡ Smooth animations and interactions
- 💾 Automatic data saving
- 🔄 Loading states for better UX

## 📱 How to Run on Android Device

### Prerequisites
Make sure you have completed the React Native development environment setup:
- Node.js installed
- Android Studio with SDK
- Android device with USB debugging enabled OR Android emulator

### Step-by-Step Instructions

1. **Clone and Install Dependencies**
   ```bash
   cd "/home/ayush-raj/Desktop/Andriod Development/TodoApp"
   npm install
   ```

2. **Start Metro Bundler** (Keep this running)
   ```bash
   npm start
   ```

3. **Run on Android Device/Emulator** (New terminal)
   ```bash
   npm run android
   ```

### Troubleshooting

If you encounter issues:

1. **Clean Build**
   ```bash
   cd android
   ./gradlew clean
   cd ..
   npm run android
   ```

2. **Reset Metro Cache**
   ```bash
   npm start -- --reset-cache
   ```

3. **Check Device Connection**
   ```bash
   adb devices
   ```

## 📚 Code Structure Explanation

### App.tsx - Main Component

The main App component contains all the application logic:

#### **Imports and Interfaces**
```typescript
interface Todo {
  id: string;          // Unique identifier
  text: string;        // Todo content
  completed: boolean;  // Completion status
  createdAt: Date;     // Creation timestamp
}
```

#### **State Management**
```typescript
const [todos, setTodos] = useState<Todo[]>([]);        // All todos
const [inputText, setInputText] = useState('');        // Input field value
const [filter, setFilter] = useState<FilterType>('all'); // Current filter
const [isLoading, setIsLoading] = useState(true);      // Loading state
```

#### **Key Functions**

**Data Persistence:**
- `loadTodos()`: Loads saved todos from device storage on app start
- `saveTodos()`: Saves todos to device storage whenever they change

**Todo Operations:**
- `addTodo()`: Creates and adds a new todo item
- `toggleTodo()`: Marks todo as complete/incomplete
- `deleteTodo()`: Removes a todo with confirmation dialog

**UI Helpers:**
- `getFilteredTodos()`: Returns todos based on current filter
- `renderTodoItem()`: Renders individual todo items in the list

#### **User Interface Components**

1. **Header**: Shows app title and remaining task count
2. **Input Section**: Text input and "Add" button
3. **Filter Buttons**: Switch between All/Active/Completed views
4. **Todo List**: Scrollable list of todo items
5. **Empty State**: Helpful message when no todos match filter

### Styling with StyleSheet

React Native uses StyleSheet for styling, similar to CSS:

```typescript
const styles = StyleSheet.create({
  container: {
    flex: 1,                    // Take full screen height
    backgroundColor: '#f5f5f5', // Light gray background
  },
  header: {
    backgroundColor: '#2196F3', // Material Blue
    paddingVertical: 20,        // Vertical padding
    paddingHorizontal: 20,      // Horizontal padding
    alignItems: 'center',       // Center content
  },
  // ... more styles
});
```

## 🔧 How Components Work

### FlatList for Performance
We use `FlatList` instead of `ScrollView` for better performance with large lists:

```typescript
<FlatList
  data={getFilteredTodos()}           // Data source
  renderItem={renderTodoItem}         // How to render each item
  keyExtractor={item => item.id}      // Unique key for each item
  ListEmptyComponent={<EmptyComponent />} // Show when list is empty
/>
```

### AsyncStorage for Persistence
AsyncStorage works like a local database:

```typescript
// Save data
await AsyncStorage.setItem('todos', JSON.stringify(todos));

// Load data
const storedTodos = await AsyncStorage.getItem('todos');
const parsedTodos = JSON.parse(storedTodos);
```

### TouchableOpacity for Interactions
All buttons use TouchableOpacity for touch feedback:

```typescript
<TouchableOpacity 
  style={styles.addButton} 
  onPress={addTodo}
>
  <Text style={styles.addButtonText}>Add</Text>
</TouchableOpacity>
```

## 🎨 Design Patterns Used

### State Updates with Functional Updates
We use functional state updates to avoid stale closures:

```typescript
// ✅ Correct way
setTodos(prevTodos => [...prevTodos, newTodo]);

// ❌ Incorrect way (can cause bugs)
setTodos([...todos, newTodo]);
```

### Array Operations
- **Add**: Spread operator to add to beginning: `[newTodo, ...prevTodos]`
- **Update**: Map to find and update: `todos.map(todo => todo.id === id ? {...todo, completed: !todo.completed} : todo)`
- **Delete**: Filter to remove: `todos.filter(todo => todo.id !== id)`

### Conditional Styling
Apply different styles based on state:

```typescript
style={[
  styles.todoText,                           // Base style
  item.completed && styles.todoTextCompleted // Additional style if completed
]}
```

## 📝 Key React Native Concepts

### Components
- **Functional Components**: Modern React pattern using hooks
- **Props**: Data passed from parent to child components
- **State**: Component-local data that can change

### Hooks
- **useState**: Manages component state
- **useEffect**: Handles side effects (data loading, saving)

### Layout
- **Flexbox**: Default layout system in React Native
- **SafeAreaView**: Respects device safe areas (notches, etc.)
- **StatusBar**: Controls the status bar appearance

### Platform-Specific Features
- **Alert**: Native alert dialogs
- **Keyboard handling**: onSubmitEditing for enter key
- **Touch feedback**: TouchableOpacity visual feedback

## 🔄 Data Flow

1. **App Starts**: Load saved todos from AsyncStorage
2. **User Types**: Update inputText state
3. **User Adds Todo**: Create new todo, add to state, clear input
4. **State Changes**: Trigger useEffect to save to AsyncStorage
5. **User Filters**: Update filter state, re-render filtered list
6. **User Toggles**: Update specific todo completion status
7. **User Deletes**: Show confirmation, remove from state

## 🎓 Learning Exercise Ideas

### Beginner Modifications
1. **Change Colors**: Modify the color scheme in styles
2. **Add Categories**: Add a category field to todos
3. **Sort Options**: Add sorting by date or alphabetically
4. **Icons**: Replace text with icons for buttons

### Intermediate Features  
1. **Due Dates**: Add date picker for todo deadlines
2. **Priority Levels**: High, medium, low priority todos
3. **Search**: Add text search functionality
4. **Swipe Actions**: Swipe to complete or delete

### Advanced Features
1. **Cloud Sync**: Integrate with Firebase or backend API
2. **Push Notifications**: Remind users of incomplete todos
3. **Dark Mode**: Theme switching capability
4. **Multiple Lists**: Separate todo lists for different projects

## 🐛 Common Issues & Solutions

### App Crashes on Startup
- Check AsyncStorage import and installation
- Verify Android device/emulator is properly connected

### Data Not Persisting
- Ensure AsyncStorage is properly linked
- Check for JSON parsing errors in console

### Styling Issues
- Remember React Native uses camelCase (backgroundColor, not background-color)
- Use numeric values for most measurements (no 'px' units)

### Performance Issues
- Use FlatList instead of ScrollView for long lists
- Avoid defining functions inside render (use useCallback if needed)

## 📱 Testing Your App

### Manual Testing Checklist
- [ ] Add a new todo
- [ ] Mark todo as complete
- [ ] Delete a todo  
- [ ] Filter by All/Active/Completed
- [ ] Close and reopen app (data should persist)
- [ ] Try adding empty todo (should show error)
- [ ] Test on different screen sizes

### Android Device Testing
1. Enable USB debugging on your Android device
2. Connect via USB cable
3. Run `adb devices` to verify connection
4. Run `npm run android` to install and launch

## 🎉 Congratulations!

You've built a complete Todo app with React Native! You now understand:

- React Native component architecture
- State management with hooks
- Data persistence with AsyncStorage  
- Mobile UI/UX best practices
- TypeScript in React Native
- Android development workflow

### Next Steps
- Try the learning exercises above
- Explore React Navigation for multi-screen apps
- Learn about REST APIs and data fetching
- Study React Native performance optimization
- Build your own unique app idea!

## 📞 Need Help?

If you're stuck or have questions:
1. Check the React Native documentation
2. Look at the code comments for explanations
3. Search Stack Overflow for specific errors
4. Join React Native community forums

Happy coding! 🚀

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
