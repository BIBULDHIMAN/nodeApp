import { fileURLToPath } from 'node:url';
import express from 'express';
import sakshiRoutes from './routes/sakshi.routes.js';
import userRoutes from './routes/user.routes.js';

const app = express();
const publicDir = fileURLToPath(new URL('../public', import.meta.url));

app.use(express.json());
app.use(express.static(publicDir));
app.use('/', sakshiRoutes);
app.use('/users', userRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

export default app;
