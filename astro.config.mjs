// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // 确保Service Worker和其他静态文件能被正确服务
  vite: {
    build: {
      rollupOptions: {
        input: {
          main: '/src/pages/index.astro'
        }
      }
    }
  }
});
