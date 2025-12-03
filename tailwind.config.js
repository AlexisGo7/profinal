/* eslint-disable @typescript-eslint/no-var-requires */ 
/* eslint-disable global-require */

/** @type {import('tailwindcss').Config} */
module.exports = {
  // 1. Configuración de Modos y Dónde Buscar
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",

  // 2. Definición del Tema (Extensión)
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // Estructura de COLORES DE SHADCN que referencia las variables HSL definidas en globals.css
        'border': 'hsl(var(--border))',
        'input': 'hsl(var(--input))',
        'ring': 'hsl(var(--ring))',
        'background': 'hsl(var(--background))', 
        'foreground': 'hsl(var(--foreground))',
        'card': 'hsl(var(--card))',
        'card-foreground': 'hsl(var(--card-foreground))',
        'muted': 'hsl(var(--muted))',
        'muted-foreground': 'hsl(var(--muted-foreground))',
        'destructive': 'hsl(var(--destructive))',
        'destructive-foreground': 'hsl(var(--destructive-foreground))',

        // COLORES TEMÁTICOS DE PORTUGAL
        'primary': 'hsl(var(--primary))',       // Rojo
        'primary-foreground': 'hsl(var(--primary-foreground))',
        'secondary': 'hsl(var(--secondary))',  // Verde Oscuro
        'secondary-foreground': 'hsl(var(--secondary-foreground))',
        'accent': 'hsl(var(--accent))',         // Dorado
        'accent-foreground': 'hsl(var(--accent-foreground))', 
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  
  // 3. PLUGINS (Ahora vacío)
  plugins: [], 
};