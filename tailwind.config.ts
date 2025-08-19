import type { Config } from "tailwindcss";

export default {
   darkMode: ["class"],
   content: [
      "./pages/**/*.{ts,tsx}",
      "./components/**/*.{ts,tsx}",
      "./app/**/*.{ts,tsx}",
      "./src/**/*.{ts,tsx}",
   ],
   prefix: "",
   theme: {
      container: {
         center: true,
         padding: '2rem',
         screens: {
            '2xl': '1400px'
         }
      },
      extend: {
         colors: {
            border: 'hsl(var(--border))',
            input: 'hsl(var(--input))',
            ring: 'hsl(var(--ring))',
            background: 'hsl(var(--background))',
            foreground: 'hsl(var(--foreground))',
            primary: {
               DEFAULT: 'hsl(var(--primary))',
               foreground: 'hsl(var(--primary-foreground))',
               glow: 'hsl(var(--primary-glow))'
            },
            secondary: {
               DEFAULT: 'hsl(var(--secondary))',
               foreground: 'hsl(var(--secondary-foreground))'
            },
            destructive: {
               DEFAULT: 'hsl(var(--destructive))',
               foreground: 'hsl(var(--destructive-foreground))'
            },
            muted: {
               DEFAULT: 'hsl(var(--muted))',
               foreground: 'hsl(var(--muted-foreground))'
            },
            accent: {
               DEFAULT: 'hsl(var(--accent))',
               foreground: 'hsl(var(--accent-foreground))'
            },
            popover: {
               DEFAULT: 'hsl(var(--popover))',
               foreground: 'hsl(var(--popover-foreground))'
            },
            card: {
               DEFAULT: 'hsl(var(--card))',
               foreground: 'hsl(var(--card-foreground))'
            },
            success: {
               DEFAULT: 'hsl(var(--success))',
               foreground: 'hsl(var(--success-foreground))'
            },
            // Elegant Gray Theme Colors
            theme: {
               'charcoal': '#374151',        // gray-700 - primary dark
               'slate': '#64748b',           // gray-500 - medium tone
               'silver': '#9ca3af',          // gray-400 - lighter tone
               'pearl': '#f3f4f6',           // gray-100 - very light
               'cloud': '#f9fafb',           // gray-50 - lightest
               'graphite': '#1f2937',        // gray-800 - darkest
               'ash': '#6b7280'              // gray-500 - neutral medium
            },
            // Nigeria flag inspired grays for your header
            'nigeria-dark': '#374151',       // gray-700 for flag sections
            'nigeria-light': '#f9fafb',      // gray-50 for white section
            sidebar: {
               DEFAULT: 'hsl(var(--sidebar-background))',
               foreground: 'hsl(var(--sidebar-foreground))',
               primary: 'hsl(var(--sidebar-primary))',
               'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
               accent: 'hsl(var(--sidebar-accent))',
               'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
               border: 'hsl(var(--sidebar-border))',
               ring: 'hsl(var(--sidebar-ring))'
            }
         },
         borderRadius: {
            lg: 'var(--radius)',
            md: 'calc(var(--radius) - 2px)',
            sm: 'calc(var(--radius) - 4px)'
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
            },
            'fadeIn': {
               '0%': { opacity: '0', transform: 'translateY(10px)' },
               '100%': { opacity: '1', transform: 'translateY(0)' }
            },
            'slideUp': {
               '0%': { opacity: '0', transform: 'translateY(20px)' },
               '100%': { opacity: '1', transform: 'translateY(0)' }
            },
            // New elegant animations
            'shimmer': {
               '0%': { transform: 'translateX(-100%)' },
               '100%': { transform: 'translateX(100%)' }
            },
            'gentle-bounce': {
               '0%, 100%': { transform: 'translateY(0)' },
               '50%': { transform: 'translateY(-2px)' }
            }
         },
         animation: {
            'accordion-down': 'accordion-down 0.2s ease-out',
            'accordion-up': 'accordion-up 0.2s ease-out',
            'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            'fade-in': 'fadeIn 0.5s ease-in-out',
            'slide-up': 'slideUp 0.5s ease-out',
            'shimmer': 'shimmer 2s infinite',
            'gentle-bounce': 'gentle-bounce 2s ease-in-out infinite'
         },
         backgroundImage: {
            'gradient-primary': 'var(--gradient-primary)',
            'gradient-hero': 'var(--gradient-hero)',
            'gradient-card': 'var(--gradient-card)',
            // New elegant gray gradients
            'gradient-elegant': 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
            'gradient-charcoal': 'linear-gradient(135deg, #374151 0%, #1f2937 100%)',
            'gradient-subtle': 'linear-gradient(to right, #f9fafb, #ffffff, #f9fafb)'
         },
         boxShadow: {
            'soft': 'var(--shadow-soft)',
            'medium': 'var(--shadow-medium)',
            'strong': 'var(--shadow-strong)',
            // Enhanced elegant shadows
            'elegant': '0 4px 6px -1px rgba(107, 114, 128, 0.1), 0 2px 4px -1px rgba(107, 114, 128, 0.06)',
            'elegant-lg': '0 10px 15px -3px rgba(107, 114, 128, 0.1), 0 4px 6px -2px rgba(107, 114, 128, 0.05)',
            'elegant-xl': '0 20px 25px -5px rgba(107, 114, 128, 0.1), 0 10px 10px -5px rgba(107, 114, 128, 0.04)'
         },
         transitionTimingFunction: {
            'smooth': 'var(--transition-smooth)',
            'bounce': 'var(--transition-bounce)',
            'elegant': 'cubic-bezier(0.4, 0, 0.2, 1)'
         }
      }
   },
   plugins: [require("tailwindcss-animate")],
} satisfies Config;