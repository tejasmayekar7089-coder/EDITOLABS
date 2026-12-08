export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { primary: '#3563E9', navy: '#17243B', soft: '#F1F6FF', muted: '#718096' },
    fontFamily: { sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] },
    boxShadow: { card: '0 8px 30px rgba(23,36,59,0.06)', lift: '0 16px 40px rgba(53,99,233,0.15)' },
  } },
  plugins: [],
}
