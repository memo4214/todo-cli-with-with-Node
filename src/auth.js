// auth.js
import fs from "fs";

const USERS_FILE = "./users.json";
const SESSION_FILE = "./session.json";

function loadUsers() {
  if (!fs.existsSync(USERS_FILE)) return [];
  return JSON.parse(fs.readFileSync(USERS_FILE));
}

function saveUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

export function register(username, password) {
  const users = loadUsers();
  if (users.find(u => u.username === username)) {
    console.log(" Username already exists");
    return;
  }
  users.push({ username, password });
  saveUsers(users);
  console.log(" User registered successfully");
}

export function login(username, password) {
  const users = loadUsers();
  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    fs.writeFileSync(SESSION_FILE, JSON.stringify({ username }));
    console.log(" Login successful! Welcome " + username);
  } else {
    console.log(" Invalid username or password");
  }
}

export function getCurrentUser() {
  if (!fs.existsSync(SESSION_FILE)) return null;
  return JSON.parse(fs.readFileSync(SESSION_FILE)).username;
}