import { existsSync } from 'node:fs';
import app from './app.js';

if (existsSync('.env')) {
  process.loadEnvFile?.('.env');
}

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
