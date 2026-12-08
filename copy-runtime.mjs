import { cpSync, rmSync } from 'node:fs';
rmSync('public', { recursive: true, force: true });
cpSync('node_modules/tapframe/assets/runtime', 'public', { recursive: true });
