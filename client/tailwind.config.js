/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#06b6d4', // cyan-500
                    light: '#22d3ee',   // cyan-400
                    dark: '#0891b2',    // cyan-600
                },
                secondary: '#3b82f6',   // blue-500
                accent: '#8b5cf6',      // purple-600
                gradient: {
                    start: '#06b6d4',   // cyan-500
                    middle: '#3b82f6',  // blue-500
                    end: '#8b5cf6',     // purple-600
                },
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            },
            backdropBlur: {
                xs: '2px',
            },
            animation: {
                'float-orb-1': 'floatOrb1 15s ease-in-out infinite',
                'float-orb-2': 'floatOrb2 18s ease-in-out infinite',
                'blink': 'blink 1s step-end infinite',
                'gradient': 'gradient 15s ease infinite',
            },
            keyframes: {
                floatOrb1: {
                    '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
                    '50%': { transform: 'translate(-50px, 50px) scale(1.1)' },
                },
                floatOrb2: {
                    '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
                    '50%': { transform: 'translate(50px, -30px) scale(1.05)' },
                },
                blink: {
                    '0%, 50%': { opacity: '1' },
                    '51%, 100%': { opacity: '0' },
                },
                gradient: {
                    '0%': { backgroundPosition: '0% 50%' },
                    '50%': { backgroundPosition: '100% 50%' },
                    '100%': { backgroundPosition: '0% 50%' },
                },
            },
            boxShadow: {
                'card': '0 4px 12px rgba(0, 0, 0, 0.05)',
                'card-hover': '0 10px 25px rgba(0, 0, 0, 0.1)',
                'glow': '0 20px 40px rgba(6, 182, 212, 0.15), 0 0 60px rgba(59, 130, 246, 0.1)',
                'glow-lg': '0 0 80px rgba(6, 182, 212, 0.4)',
            },
        },
    },
    plugins: [],
}
