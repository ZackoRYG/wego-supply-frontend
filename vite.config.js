import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  return {
    plugins: [react()],
    define: {
      // Define environment-specific variables
      'process.env.REACT_APP_BACKEND_URL': JSON.stringify(
        mode === 'production'
          ? 'https://team-21.supply.seuswe.rocks'
          : 'http://localhost:6969'
      ),
      'process.env.API_ROUTE': JSON.stringify('/api'),
      'process.env.USER_ROUTE': JSON.stringify('/user'),
      'process.env.DATA_ROUTE': JSON.stringify('/data'),
      'process.env.VEHICLE_ROUTE': JSON.stringify('/vehicles')
    },
  };
});