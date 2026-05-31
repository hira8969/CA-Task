/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#050505',
        navy: '#07111D',
        cyan: '#00F5FF',
        electric: '#0099FF',
        violet: '#7B2EFF',
        pink: '#FF00E5'
      },
      fontFamily: {
        display: ['Orbitron', 'Rajdhani', 'system-ui', 'sans-serif'],
        body: ['Inter', 'Rajdhani', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        neon: '0 0 24px rgba(0, 245, 255, 0.45)',
        pink: '0 0 28px rgba(255, 0, 229, 0.36)'
      }
    }
  },
  plugins: []
};
