import { users } from '../data/users.js';
import { buildUserDetails } from '../data/userDetails.js';

export function getAllUsers() {
  return users;
}

export function getUserById(id) {
  return users.find((user) => user.id === id) || null;
}

/**
 * Returns full details for all users, with optional case-insensitive country/state filters.
 * @param {{ country?: string, state?: string }} [filters]
 */
export function getAllUserDetails({ country, state } = {}) {
  let details = users.map(buildUserDetails);

  if (country) {
    const needle = country.trim().toLowerCase();
    details = details.filter((item) => item.country.toLowerCase() === needle);
  }

  if (state) {
    const needle = state.trim().toLowerCase();
    details = details.filter((item) => item.state.toLowerCase() === needle);
  }

  return details;
}

/**
 * Returns full details for a single user by ID, or null if not found.
 * @param {number} id
 */
export function getUserDetailsById(id) {
  const user = getUserById(id);
  return user ? buildUserDetails(user) : null;
}
