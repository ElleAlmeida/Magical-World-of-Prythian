//** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                norturna: {
                    dark: '#05030a',
                    purple: '#1a0b2e',
                    violet: '#3b1456',
                    silver: '#c4b5fd',
                    accent: '#8b5cf6',
                }
            },
        },
    },
    plugins: [],
}