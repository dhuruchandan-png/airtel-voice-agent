import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({ base: '/airtel-voice-agent/', plugins: [react(), tailwindcss()], server: { fs: { allow: ['..'] } } });
