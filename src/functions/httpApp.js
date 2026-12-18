import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { basename, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { app } from '@azure/functions';
import * as userService from '../services/user.service.js';
import { renderSakshiPage, renderSurprisePage } from '../views/sakshiPage.js';
import { renderEveningPage } from '../views/sakshiEveningPage.js';

const publicDir = fileURLToPath(new URL('../../public', import.meta.url));

const MIME_TYPES = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.mp3': 'audio/mpeg',
  '.svg': 'image/svg+xml',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
};

function htmlResponse(html) {
  return {
    status: 200,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
    body: html,
  };
}

function jsonResponse(status, data) {
  return {
    status,
    jsonBody: data,
  };
}

app.http('health', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: '',
  handler: async () => jsonResponse(200, { success: true, message: 'API is running' }),
});

app.http('getUsers', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: 'api/users',
  handler: async () => jsonResponse(200, userService.getAllUsers()),
});

app.http('getUserById', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: 'api/users/{id}',
  handler: async (request) => {
    const id = Number(request.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return jsonResponse(400, { error: 'Invalid user ID' });
    }

    const user = userService.getUserById(id);
    if (!user) {
      return jsonResponse(404, { error: 'User not found' });
    }

    return jsonResponse(200, user);
  },
});

app.http('sakshiPage', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: 'api/sakshi',
  handler: async () => htmlResponse(renderSakshiPage()),
});

app.http('sakshiSurprisePage', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: 'api/sakshi/surprise',
  handler: async () => htmlResponse(renderSurprisePage()),
});

app.http('sakshiEveningPage', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: 'api/sakshi/evening',
  handler: async () => htmlResponse(renderEveningPage()),
});

app.http('publicAsset', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: '{file}',
  handler: async (request) => {
    const file = request.params.file || '';
    const safeName = basename(file);
    const contentType = MIME_TYPES[extname(safeName).toLowerCase()];

    if (!safeName || safeName !== file || safeName.startsWith('.') || !contentType) {
      return jsonResponse(404, { error: 'Route not found' });
    }

    const filePath = join(publicDir, safeName);
    if (!existsSync(filePath)) {
      return jsonResponse(404, { error: 'Route not found' });
    }

    const body = await readFile(filePath);
    return {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=3600',
      },
      body,
    };
  },
});
