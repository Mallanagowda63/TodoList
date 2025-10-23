import React, { useState } from 'react';
import { View, Text, FlatList, Alert } from 'react-native';
import TaskInput from '../components/TaskInput';
import TaskItem from '../components/TaskItem';
import styles from '../styles/styles';

export default function TodoScreen() {
  const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
    if (task.trim().length === 0) {
      Alert.alert('Error', 'Please enter a task!');
      return;
    }
    setTasks([...tasks, { id: Date.now().toString(), text: task }]);
  };

  const editTask = (id, newText) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, text: newText } : task)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>My To-Do List</Text>
      <TaskInput onAddTask={addTask} />
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem task={item} onDelete={deleteTask} onEdit={editTask} />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No tasks yet. Add one!</Text>}
      />
    </View>
  );
}
