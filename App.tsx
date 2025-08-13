/**
 * Todo App - Main Application Component
 * This is the entry point of our Todo application
 * 
 * Features included:
 * - Add new todos
 * - Mark todos as complete/incomplete
 * - Delete todos
 * - Filter todos (All, Active, Completed)
 * - Persistent storage using AsyncStorage
 * 
 * @format
 */

import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Define the structure of a Todo item
interface Todo {
  id: string;          // Unique identifier for each todo
  text: string;        // The todo text content
  completed: boolean;  // Whether the todo is completed or not
  createdAt: Date;     // When the todo was created
}

// Define filter types for displaying todos
type FilterType = 'all' | 'active' | 'completed';

/**
 * Empty state component for when no todos match the current filter
 */
const EmptyComponent: React.FC<{ filter: FilterType }> = ({ filter }) => (
  <View style={styles.emptyContainer}>
    <Text style={styles.emptyText}>
      {filter === 'all' 
        ? "No todos yet! Add one above." 
        : filter === 'active'
        ? "No active todos! 🎉🎉"
        : "No completed todos yet."}
    </Text>
  </View>
);

function App(): React.JSX.Element {
  // State to store all todos
  const [todos, setTodos] = useState<Todo[]>([]);
  
  // State to store the input text for new todos
  const [inputText, setInputText] = useState('');
  
  // State to store current filter (all, active, completed)
  const [filter, setFilter] = useState<FilterType>('all');
  
  // State to track if app is loading data
  const [isLoading, setIsLoading] = useState(true);

  // Load todos from AsyncStorage when app starts
  useEffect(() => {
    loadTodos();
  }, []);

  // Save todos to AsyncStorage whenever todos change
  useEffect(() => {
    if (!isLoading) {
      saveTodos();
    }
  }, [todos, isLoading]); // eslint-disable-line react-hooks/exhaustive-deps

  /**
   * Load todos from AsyncStorage
   * AsyncStorage is like a local database that persists data even when app is closed
   */
  const loadTodos = async () => {
    try {
      const storedTodos = await AsyncStorage.getItem('todos');
      if (storedTodos) {
        const parsedTodos = JSON.parse(storedTodos);
        // Convert date strings back to Date objects
        const todosWithDates = parsedTodos.map((todo: any) => ({
          ...todo,
          createdAt: new Date(todo.createdAt),
        }));
        setTodos(todosWithDates);
      }
    } catch (error) {
      console.error('Error loading todos:', error);
      Alert.alert('Error', 'Failed to load todos');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Save todos to AsyncStorage
   */
  const saveTodos = async () => {
    try {
      await AsyncStorage.setItem('todos', JSON.stringify(todos));
    } catch (error) {
      console.error('Error saving todos:', error);
    }
  };

  /**
   * Add a new todo
   * This function is called when user presses the "Add" button
   */
  const addTodo = () => {
    // Check if input is not empty (remove whitespace and check length)
    if (inputText.trim().length === 0) {
      Alert.alert('Invalid Input', 'Please enter a valid todo item');
      return;
    }

    // Create a new todo object
    const newTodo: Todo = {
      id: Date.now().toString(), // Simple ID generation using timestamp
      text: inputText.trim(),    // Remove extra whitespace
      completed: false,          // New todos are always incomplete
      createdAt: new Date(),     // Current date and time
    };

    // Add the new todo to the beginning of the todos array
    setTodos(prevTodos => [newTodo, ...prevTodos]);
    
    // Clear the input field
    setInputText('');
  };

  /**
   * Toggle completion status of a todo
   * @param id - The ID of the todo to toggle
   */
  const toggleTodo = (id: string) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  /**
   * Delete a todo
   * @param id - The ID of the todo to delete
   */
  const deleteTodo = (id: string) => {
    Alert.alert(
      'Delete Todo',
      'Are you sure you want to delete this todo?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
          },
        },
      ]
    );
  };

  /**
   * Get filtered todos based on current filter
   */
  const getFilteredTodos = () => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      default:
        return todos;
    }
  };

  /**
   * Render individual todo item
   * This function is called for each todo in the FlatList
   */
  const renderTodoItem = ({ item }: { item: Todo }) => (
    <View style={styles.todoItem}>
      {/* Checkbox to toggle completion */}
      <TouchableOpacity
        style={[styles.checkbox, item.completed && styles.checkboxCompleted]}
        onPress={() => toggleTodo(item.id)}
      >
        {item.completed && <Text style={styles.checkmark}>✓</Text>}
      </TouchableOpacity>

      {/* Todo text */}
      <Text
        style={[
          styles.todoText,
          item.completed && styles.todoTextCompleted,
        ]}
      >
        {item.text}
      </Text>

      {/* Delete button */}
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => deleteTodo(item.id)}
      >
        <Text style={styles.deleteButtonText}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );

  /**
   * Get count of active (incomplete) todos
   */
  const activeTodosCount = todos.filter(todo => !todo.completed).length;

  // Show loading screen while data is being loaded
  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading your todos...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          {/* Logo Options - Choose one by commenting/uncommenting */}
          
          {/* Option 1: Simple Emoji Logo */}
          <Text style={styles.logoEmoji}>📝</Text>
          
          {/* Option 2: Checkmark Logo (uncomment to use)
          <Text style={styles.logoEmoji}>✅</Text>
          */}
          
          {/* Option 3: Professional Icon Logo (uncomment to use)
          <View style={styles.professionalLogo}>
            <Text style={styles.logoCheckmark}>✓</Text>
          </View>
          */}
          
          {/* Option 4: Multi-part Logo (uncomment to use)
          <View style={styles.combinedLogo}>
            <Text style={styles.logoIcon}>📋</Text>
            <Text style={styles.logoText}>Do</Text>
          </View>
          */}
          
          <Text style={styles.headerTitle}>My Todo App</Text>
        </View>
        <Text style={styles.headerSubtitle}>
          {activeTodosCount} {activeTodosCount === 1 ? 'task' : 'tasks'} remaining
        </Text>
      </View>

      {/* Input section for adding new todos */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder="What needs to be done?"
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={addTodo} // Allow adding todo by pressing Enter
          maxLength={100} // Limit input length
        />
        <TouchableOpacity style={styles.addButton} onPress={addTodo}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      {/* Filter buttons */}
      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[styles.filterButton, filter === 'all' && styles.filterButtonActive]}
          onPress={() => setFilter('all')}
        >
          <Text style={[styles.filterButtonText, filter === 'all' && styles.filterButtonTextActive]}>
            All ({todos.length})
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.filterButton, filter === 'active' && styles.filterButtonActive]}
          onPress={() => setFilter('active')}
        >
          <Text style={[styles.filterButtonText, filter === 'active' && styles.filterButtonTextActive]}>
            Active ({activeTodosCount})
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.filterButton, filter === 'completed' && styles.filterButtonActive]}
          onPress={() => setFilter('completed')}
        >
          <Text style={[styles.filterButtonText, filter === 'completed' && styles.filterButtonTextActive]}>
            Completed ({todos.length - activeTodosCount})
          </Text>
        </TouchableOpacity>
      </View>

      {/* Todo list */}
      <FlatList
        data={getFilteredTodos()}
        renderItem={renderTodoItem}
        keyExtractor={item => item.id}
        style={styles.todoList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<EmptyComponent filter={filter} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
  },
  header: {
    backgroundColor: '#4121f3ff',
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  headerTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  // Logo Option 1 & 2: Simple Emoji
  logoEmoji: {
    marginTop: 35,
    fontSize: 25,
    marginRight: 10,
  },
  // Logo Option 3: Professional Icon
  professionalLogo: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  logoCheckmark: {
    fontSize: 18,
    color: '#4121f3ff',
    fontWeight: 'bold',
  },
  // Logo Option 4: Combined Logo
  combinedLogo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  logoIcon: {
    fontSize: 28,
    marginRight: 4,
  },
  logoText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    fontStyle: 'italic',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 20,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    marginRight: 10,
    backgroundColor: '#f9f9f9',
  },
  addButton: {
    backgroundColor: '#4121f3ff',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  filterContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    justifyContent: 'space-around',
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  filterButtonActive: {
    backgroundColor: '#4121f3ff',
  },
  filterButtonText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  filterButtonTextActive: {
    color: '#fff',
  },
  todoList: {
    flex: 1,
    backgroundColor: '#fff',
  },
  todoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#ddd',
    marginRight: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxCompleted: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  checkmark: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  todoText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  todoTextCompleted: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  deleteButton: {
    padding: 8,
  },
  deleteButtonText: {
    fontSize: 18,
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
});

export default App;
