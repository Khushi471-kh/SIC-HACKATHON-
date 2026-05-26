@import 'tailwindcss';
@import 'tw-animate-css';

@custom-variant dark (&:is(.dark *));

:root {
  /* Fix My Road - Light theme with pink accent */
  --background: #FFFFFF;
  --foreground: #31333F;
  --card: #FFFFFF;
  --card-foreground: #31333F;
  --popover: #FFFFFF;
  --popover-foreground: #31333F;
  --primary: #F63366;
  --primary-foreground: #FFFFFF;
  --secondary: #F0F2F6;
  --secondary-foreground: #31333F;
  --muted: #F0F2F6;
  --muted-foreground: #6B7280;
  --accent: #F0F2F6;
  --accent-foreground: #31333F;
  --destructive: #EF4444;
  --destructive-foreground: #FFFFFF;
  --border: #E5E7EB;
  --input: #E5E7EB;
  --ring: #F63366;
  --chart-1: #F63366;
  --chart-2: #10B981;
  --chart-3: #3B82F6;
  --chart-4: #F59E0B;
  --chart-5: #8B5CF6;
  --radius: 0.75rem;
  --sidebar: #FFFFFF;
  --sidebar-foreground: #31333F;
  --sidebar-primary: #F63366;
  --sidebar-primary-foreground: #FFFFFF;
  --sidebar-accent: #F0F2F6;
  --sidebar-accent-foreground: #31333F;
  --sidebar-border: #E5E7EB;
  --sidebar-ring: #F63366;
  
  /* Custom colors */
  --success: #10B981;
  --warning: #F59E0B;
  --danger: #EF4444;
  --glass: rgba(255, 255, 255, 0.8);
  --glass-border: rgba(229, 231, 235, 0.5);
}

.dark {
  --background: #1F2937;
  --foreground: #F9FAFB;
  --card: #374151;
  --card-foreground: #F9FAFB;
  --popover: #374151;
  --popover-foreground: #F9FAFB;
  --primary: #F63366;
  --primary-foreground: #FFFFFF;
  --secondary: #4B5563;
  --secondary-foreground: #F9FAFB;
  --muted: #4B5563;
  --muted-foreground: #9CA3AF;
  --accent: #4B5563;
  --accent-foreground: #F9FAFB;
  --destructive: #EF4444;
  --destructive-foreground: #FFFFFF;
  --border: #4B5563;
  --input: #4B5563;
  --ring: #F63366;
  --chart-1: #F63366;
  --chart-2: #10B981;
  --chart-3: #3B82F6;
  --chart-4: #F59E0B;
  --chart-5: #8B5CF6;
  --sidebar: #374151;
  --sidebar-foreground: #F9FAFB;
  --sidebar-primary: #F63366;
  --sidebar-primary-foreground: #FFFFFF;
  --sidebar-accent: #4B5563;
  --sidebar-accent-foreground: #F9FAFB;
  --sidebar-border: #4B5563;
  --sidebar-ring: #F63366;
}

@theme inline {
  --font-sans: 'Inter', 'Inter Fallback', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', 'JetBrains Mono Fallback', monospace;
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --color-success: var(--success);
  --color-warning: var(--warning);
  --color-danger: var(--danger);
  --color-glass: var(--glass);
  --color-glass-border: var(--glass-border);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
  }
}

/* Glass morphism utility */
.glass {
  background: var(--glass);
  backdrop-filter: blur(12px);
  border: 1px solid var(--glass-border);
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: var(--secondary);
}

::-webkit-scrollbar-thumb {
  background: var(--border);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--muted-foreground);
}
