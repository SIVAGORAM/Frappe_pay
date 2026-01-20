/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#008EC0', // Used in Buttons, Active Text
          dark: '#007aaa',
          light: '#33A5CD',
        },
        secondary: {
          DEFAULT: '#6c757d',
          light: '#868e96',
          dark: '#495057',
        },
        navbar: {
          DEFAULT: '#0077B5', // Navbar background
          hover: '#005a8e',
        },
        sidebar: {
            header: '#e6ecf0',
            subHeader: '#f7f7f7',
            hover: '#f0f0f0',
            active: '#d9edf7',
            border: '#ccc',
        },
        input: {
            border: '#ccc',
            focus: '#66afe9',
            label: '#444',
            placeholder: '#888',
        },
        success: {
            DEFAULT: '#28a745',
            bg: '#d4edda',
        },
        danger: {
            DEFAULT: '#d9534f',
            bg: '#f8d7da',
        },
        warning: { // Added back for completeness
            DEFAULT: '#ffc107', 
            bg: '#fff3cd',
        },
        gray: {
            50: '#f9f9f9',   // Very light gray
            100: '#f0f2f5',
            200: '#e4e6eb',
            300: '#cccccc',  // Standard Border
            400: '#999999',
            500: '#888888',  // Separator Color
            600: '#666666',
            700: '#444444',  // Label Color
            800: '#333333',  // Primary Text
            900: '#111827',
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', "Segoe UI", 'Roboto', "Helvetica Neue", 'Arial', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)',
        'card-hover': '0 10px 20px rgba(0,0,0,0.19), 0 6px 6px rgba(0,0,0,0.23)',
      }
    },
  },
  plugins: [],
}
