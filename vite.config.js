import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { existsSync } from 'fs';
import { spawn } from 'child_process';

let php = 'php';
if (existsSync('D:\\xampp\\php\\php.exe')) php = 'D:\\xampp\\php\\php.exe';
else if (existsSync('C:\\xampp\\php\\php.exe')) php = 'C:\\xampp\\php\\php.exe';

const jalankanPhp = {
  name: 'jalankan-php',
  configureServer(server) {
    const proses = spawn(php, ['-S', '127.0.0.1:8000']);
    server.httpServer.on('close', () => proses.kill());
  },
};

export default defineConfig({
  plugins: [react(), jalankanPhp],
  server: {
    proxy: {
      '/api': 'http://127.0.0.1:8000',
    },
  },
});
