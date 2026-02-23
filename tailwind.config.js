/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: {
                    DEFAULT: '#1E1230', // Midnight Ink / Dark Mode bg
                    light: '#EDE7F6',   // Soft Lilac / Light Mode bg
                },
                primary: {
                    DEFAULT: '#4B1D8F', // Royal Purple
                    gradient: '#6A2DBE',// Electric Violet
                },
                accent: {
                    DEFAULT: '#FF6A4D', // Coral Glass
                },
                text: {
                    light: '#FFFFFF',   // Pure White
                    dark: '#1E1230',    // Midnight Ink
                }
            },
            fontFamily: {
                sans: ['Plus Jakarta Sans', 'Outfit', 'sans-serif'],
                body: ['Inter', 'Plus Jakarta Sans', 'sans-serif'],
                mono: ['IBM Plex Mono', 'monospace'],
                serif: ['Playfair Display', 'serif'], // Used for the massive serif italic drama font
            }
        },
    },
    plugins: [],
}
