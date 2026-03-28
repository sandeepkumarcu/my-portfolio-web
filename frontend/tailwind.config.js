/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  safelist: [
    'border-blue-500/20', 'border-blue-500/30', 'border-blue-500/40',
    'border-purple-500/20', 'border-purple-500/30', 'border-purple-500/40',
    'border-cyan-500/20', 'border-cyan-500/30', 'border-cyan-500/40',
    'border-green-500/20', 'border-green-500/30', 'border-green-500/40',
    'border-orange-500/20', 'border-orange-500/30', 'border-orange-500/40',
    'border-pink-500/20', 'border-pink-500/30', 'border-pink-500/40',
    'hover:border-blue-500/30', 'hover:border-blue-500/40',
    'hover:border-purple-500/30', 'hover:border-purple-500/40',
    'hover:border-cyan-500/30', 'hover:border-cyan-500/40',
    'hover:border-green-500/30', 'hover:border-green-500/40',
    'hover:border-orange-500/30', 'hover:border-orange-500/40',
    'hover:border-pink-500/30', 'hover:border-pink-500/40',
    'bg-blue-500/10', 'bg-purple-500/10', 'bg-cyan-500/10', 'bg-green-500/10', 'bg-orange-500/10', 'bg-pink-500/10',
    'text-blue-400', 'text-purple-400', 'text-cyan-400', 'text-green-400', 'text-orange-400', 'text-pink-400',
    'bg-blue-500', 'bg-purple-500', 'bg-cyan-500', 'bg-green-500', 'bg-orange-500', 'bg-pink-500',
    'hover:shadow-blue-500/10', 'hover:shadow-purple-500/10', 'hover:shadow-cyan-500/10',
    'hover:shadow-green-500/10', 'hover:shadow-orange-500/10', 'hover:shadow-pink-500/10',
    'from-blue-500/15', 'from-purple-500/15', 'from-cyan-500/15', 'from-green-500/15', 'from-orange-500/15', 'from-pink-500/15',
    'to-blue-600/5', 'to-purple-600/5', 'to-cyan-600/5', 'to-green-600/5', 'to-orange-600/5', 'to-pink-600/5',
  ],
  theme: {
  	extend: {
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		colors: {
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		keyframes: {
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};