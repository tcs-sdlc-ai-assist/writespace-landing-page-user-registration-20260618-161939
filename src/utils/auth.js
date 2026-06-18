/**
 * Authentication utilities for checking user status and handling registration/login.
 * All user data is stored in localStorage for demo purposes only.
 * No sensitive data is exposed in logs or client code.
 */

import { safeGetItem, safeSetItem } from './localStorage';

// Key for storing users and session in localStorage
const USERS_KEY = 'ws_users';
const SESSION_KEY = 'ws_session';

/**
 * Check if a user is authenticated (session exists).
 * @returns {boolean}
 */
export function isAuthenticated() {
  try {
    const session = safeGetItem(SESSION_KEY);
    return !!(session && session.email);
  } catch {
    return false;
  }
}

/**
 * Register a new user.
 * @param {Object} user
 * @param {string} user.username
 * @param {string} user.email
 * @param {string} user.password
 * @returns {Promise<void>}
 * @throws {Error} If user with email already exists
 */
export async function registerUser({ username, email, password }) {
  // Simulate async for future API integration
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        // Get users from localStorage
        const users = safeGetItem(USERS_KEY) || [];
        // Check if email already exists
        if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
          reject(new Error('USER_EXISTS'));
          return;
        }
        // Store user (password is stored in plain text for demo only; never do this in production)
        const newUser = {
          username,
          email,
          password,
          createdAt: Date.now(),
        };
        users.push(newUser);
        safeSetItem(USERS_KEY, users);
        resolve();
      } catch {
        reject(new Error('REGISTRATION_FAILED'));
      }
    }, 400);
  });
}

/**
 * Log in a user.
 * @param {Object} credentials
 * @param {string} credentials.email
 * @param {string} credentials.password
 * @returns {Promise<void>}
 * @throws {Error} If credentials are invalid
 */
export async function loginUser({ email, password }) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const users = safeGetItem(USERS_KEY) || [];
        const user = users.find(
          (u) =>
            u.email.toLowerCase() === email.toLowerCase() &&
            u.password === password
        );
        if (!user) {
          reject(new Error('INVALID_CREDENTIALS'));
          return;
        }
        // Set session (do not store password in session)
        safeSetItem(SESSION_KEY, {
          email: user.email,
          username: user.username,
          loginAt: Date.now(),
        });
        resolve();
      } catch {
        reject(new Error('LOGIN_FAILED'));
      }
    }, 400);
  });
}

/**
 * Log out the current user.
 */
export function logoutUser() {
  try {
    safeSetItem(SESSION_KEY, null);
  } catch {
    // Ignore errors
  }
}

/**
 * Get the current authenticated user (if any).
 * @returns {Object|null}
 */
export function getCurrentUser() {
  try {
    const session = safeGetItem(SESSION_KEY);
    if (!session || !session.email) return null;
    const users = safeGetItem(USERS_KEY) || [];
    const user = users.find(
      (u) => u.email.toLowerCase() === session.email.toLowerCase()
    );
    if (!user) return null;
    // Do not return password
    const { password, ...safeUser } = user;
    return safeUser;
  } catch {
    return null;
  }
}