// src/command.js
import inquirer from 'inquirer';
import { initDB, readDB, writeDB } from './db.js';

initDB();
// Main menu function
async function mainMenu() {
  const { action } = await inquirer.prompt([
    {
      type: 'list',
      name: 'action',
      message: 'Select an action (add, edit, delete, view, complete, exit):',
      choices: ['add', 'edit', 'delete', 'view', 'complete', 'exit']
    }
  ]);
// Handle user action
  switch (action) {
    case 'add':
      await handleAddTask();
      break;
    case 'edit':
      await handleEditTask();
      break;
    case 'delete':
      await handleDeleteTask();
      break;
    case 'view':
      await handleViewTasks();
      break;
    case 'complete':
      await handleCompleteTask();
      break;
    case 'exit':
      console.log('Exiting...');
      process.exit(0);
  }
}

mainMenu();

// Add task function
async function handleAddTask() {
  const { text } = await inquirer.prompt([
    { type: 'input', name: 'text', message: 'Enter task description:' }
  ]);

  const db = readDB();
  const newTask = {
    id: db.todos.length ? Math.max(...db.todos.map(t => t.id)) + 1 : 1,
    text: text.trim(),
    completed: false 
  };

  db.todos.push(newTask);
  writeDB(db);
  console.log(`Task "${newTask.text}" added successfully.`);
  await mainMenu();
}

// Edit task function
async function handleEditTask() {
  const db = readDB();
  if (db.todos.length === 0) {
    console.log("No tasks to edit.");
    return await mainMenu();
  }

  const { id } = await inquirer.prompt([
    { type: 'number', name: 'id', message: 'Enter task ID to edit:' }
  ]);

  const task = db.todos.find(t => t.id === id);
  if (!task) {
    console.log(`Task with ID ${id} not found.`);
    return await mainMenu();
  }

  const { newText } = await inquirer.prompt([
    { type: 'input', name: 'newText', message: 'Enter new task description:' }
  ]);

  task.text = newText.trim();
  writeDB(db);
  console.log(`Task [${id}] updated successfully to: "${task.text}"`);
  console.log(task);
  await mainMenu();
}

// Delete task function
async function handleDeleteTask() {
  const db = readDB();
  if (db.todos.length === 0) {
    console.log("No tasks to delete.");
    return await mainMenu();
  }

  const { id } = await inquirer.prompt([
    { type: 'number', name: 'id', message: 'Enter task ID to delete:' }
  ]);

  const taskIndex = db.todos.findIndex(t => t.id === id);
  if (taskIndex === -1) {
    console.log(`Task with ID ${id} not found.`);
    return await mainMenu();
  }

  const [deletedTask] = db.todos.splice(taskIndex, 1);
  writeDB(db);
  console.log(`Task "${deletedTask.text}" deleted successfully.`);
  await mainMenu();
}

// View tasks function
async function handleViewTasks() {
  const db = readDB();
  if (db.todos.length === 0) {
    console.log("No tasks found.");
    return await mainMenu();
  }

  console.log("\n=== Task List ===");
  db.todos.forEach(task => {
    console.log(
      `[${task.id}] ${task.text} - ${task.completed ? "✔️ Completed" : "⏳ Not Completed"}`
    );
  });
  console.log("=================\n");
  await mainMenu();
}

// Complete task function
async function handleCompleteTask() {
  const db = readDB();

  if (db.todos.length === 0) {
    console.log("No tasks found.");
    return await mainMenu();
  }

  const { id } = await inquirer.prompt([
    { type: 'number', name: 'id', message: 'Enter task ID to mark as complete:' }
  ]);

  const taskIndex = db.todos.findIndex(t => t.id === id);

  if (taskIndex === -1) {
    console.log(`Task with ID ${id} not found.`);
    return await mainMenu();
  }

  db.todos[taskIndex].completed = true;   
  writeDB(db);

  console.log(`Task [${id}] marked as completed successfully.`);
  await mainMenu();
}