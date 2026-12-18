import * as userService from '../services/user.service.js';

function respondWithUserById(req, res, finder) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid user ID' });
  }

  const record = finder(id);
  if (!record) {
    return res.status(404).json({ error: 'User not found' });
  }

  return res.json(record);
}

export function getUsers(_req, res) {
  const users = userService.getAllUsers();
  res.json(users);
}

export function getUserById(req, res) {
  return respondWithUserById(req, res, userService.getUserById);
}

export function getAllUserDetails(req, res) {
  const { country, state } = req.query;
  const details = userService.getAllUserDetails({
    country: typeof country === 'string' ? country : undefined,
    state: typeof state === 'string' ? state : undefined,
  });
  res.json(details);
}

export function getUserDetailsById(req, res) {
  return respondWithUserById(req, res, userService.getUserDetailsById);
}
