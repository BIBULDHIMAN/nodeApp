import * as userService from '../services/user.service.js';

export function getUsers(_req, res) {
  const users = userService.getAllUsers();
  res.json(users);
}

export function getUserById(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid user ID' });
  }

  const user = userService.getUserById(id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  return res.json(user);
}
