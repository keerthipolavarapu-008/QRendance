// Base API URL
const API_BASE = 'http://localhost:4000/api';

// GET request
async function apiGet(path) {
  const token = getToken();
  const res = await fetch(API_BASE + path, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    }
  });
  if (!res.ok) throw await res.json().catch(() => ({ message: res.statusText }));
  return res.json();
}

// POST request
async function apiPost(path, body) {
  const token = getToken();
  const res = await fetch(API_BASE + path, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw await res.json().catch(() => ({ message: res.statusText }));
  return res.json();
}

// DELETE request
async function apiDelete(path) {
  const token = getToken();
  const res = await fetch(API_BASE + path, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    }
  });
  if (!res.ok) throw await res.json().catch(() => ({ message: res.statusText }));
  return res.json();
}

// -------------------
// Logout functions
// -------------------

// Logout user
function logoutUser() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'login.html';
}

// Logout admin
function logoutAdmin() {
  localStorage.removeItem('adminAuth');
  window.location.href = 'admin-login.html';
}

// -------------------
// Auth checks
// -------------------

// Require user login
function requireUserAuth() {
  if (!localStorage.getItem('token')) window.location.href = 'login.html';
}

// Require admin login
function requireAdminAuth() {
  if (!localStorage.getItem('adminAuth')) window.location.href = 'admin-login.html';
}

// -------------------
// Token & user management
// -------------------
function setToken(token) { localStorage.setItem('token', token); }
function getToken() { return localStorage.getItem('token'); }
function setUser(user) { localStorage.setItem('user', JSON.stringify(user)); }
function getUser() { return JSON.parse(localStorage.getItem('user')); }
