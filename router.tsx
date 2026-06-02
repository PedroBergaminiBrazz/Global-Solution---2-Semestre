@import "tailwindcss" source(none);
@source "../src";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

/*
 * Design system definition.
 *
 * The @theme inline block maps CSS custom properties to Tailwind utility
 * classes (e.g. --color-primary -> bg-primary, text-primary).
 *
 * The :root and .dark blocks define the actual color values using oklch.
 * All colors MUST use oklch format.
 *
 * To add a new semantic color:
 * 1. Add the variable to :root (light value) and .dark (dark value)
 * 2. Register it in @theme inline as --color-<name>: var(--<name>)
 */

@theme inline {
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --radius-2xl: calc(var(--radius) + 8px);
  --radius-3xl: calc(var(--radius) + 12px);
  --radius-4xl: calc(var(--radius) + 16px);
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
  --color-ring-offset-background: var(--background);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
}

:root {
  --radius: 0.75rem;
  --background: oklch(0.14 0.04 270);
  --foreground: oklch(0.97 0.01 250);
  --card: oklch(0.19 0.05 270);
  --card-foreground: oklch(0.97 0.01 250);
  --popover: oklch(0.19 0.05 270);
  --popover-foreground: oklch(0.97 0.01 250);
  --primary: oklch(0.75 0.18 220);
  --primary-foreground: oklch(0.14 0.04 270);
  --secondary: oklch(0.28 0.08 280);
  --secondary-foreground: oklch(0.97 0.01 250);
  --muted: oklch(0.24 0.05 270);
  --muted-foreground: oklch(0.75 0.04 250);
  --accent: oklch(0.7 0.22 320);
  --accent-foreground: oklch(0.14 0.04 270);
  --destructive: oklch(0.65 0.25 25);
  --destructive-foreground: oklch(0.97 0.01 250);
  --border: oklch(0.35 0.06 270 / 60%);
  --input: oklch(0.25 0.05 270);
  --ring: oklch(0.75 0.18 220);
  --chart-1: oklch(0.75 0.18 220);
  --chart-2: oklch(0.7 0.22 320);
  --chart-3: oklch(0.8 0.18 170);
  --chart-4: oklch(0.82 0.18 90);
  --chart-5: oklch(0.65 0.22 25);
  --sidebar: oklch(0.16 0.04 270);
  --sidebar-foreground: oklch(0.97 0.01 250);
  --sidebar-primary: oklch(0.75 0.18 220);
  --sidebar-primary-foreground: oklch(0.14 0.04 270);
  --sidebar-accent: oklch(0.24 0.05 270);
  --sidebar-accent-foreground: oklch(0.97 0.01 250);
  --sidebar-border: oklch(0.35 0.06 270 / 60%);
  --sidebar-ring: oklch(0.75 0.18 220);

  --gradient-cosmic: linear-gradient(135deg, oklch(0.55 0.2 260), oklch(0.6 0.22 320));
  --gradient-hero: linear-gradient(180deg, oklch(0.14 0.04 270 / 0) 0%, oklch(0.14 0.04 270) 100%);
  --gradient-glow: radial-gradient(ellipse at center, oklch(0.55 0.2 260 / 0.4), transparent 70%);
  --shadow-glow: 0 0 60px oklch(0.55 0.2 260 / 0.45);
  --shadow-elegant: 0 20px 60px -20px oklch(0.05 0.05 270 / 0.7);
  --transition-smooth: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

@layer base {
  * {
    border-color: var(--color-border);
  }

  body {
    background-color: var(--color-background);
    color: var(--color-foreground);
    font-family: 'Inter', system-ui, sans-serif;
    background-image:
      radial-gradient(circle at 20% 10%, oklch(0.4 0.18 280 / 0.18), transparent 50%),
      radial-gradient(circle at 80% 80%, oklch(0.5 0.18 200 / 0.15), transparent 55%);
    background-attachment: fixed;
  }

  h1, h2, h3, h4 {
    font-family: 'Space Grotesk', 'Inter', sans-serif;
    letter-spacing: -0.02em;
  }
}

@layer utilities {
  .text-gradient {
    background: var(--gradient-cosmic);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
  .bg-cosmic { background: var(--gradient-cosmic); }
  .shadow-glow { box-shadow: var(--shadow-glow); }
  .shadow-elegant { box-shadow: var(--shadow-elegant); }

  .star-field::before {
    content: '';
    position: absolute; inset: 0;
    background-image:
      radial-gradient(1px 1px at 20% 30%, white, transparent),
      radial-gradient(1px 1px at 60% 70%, white, transparent),
      radial-gradient(1px 1px at 80% 20%, white, transparent),
      radial-gradient(2px 2px at 40% 80%, white, transparent),
      radial-gradient(1px 1px at 90% 50%, white, transparent),
      radial-gradient(1px 1px at 10% 60%, white, transparent);
    background-size: 200px 200px;
    opacity: 0.4;
    animation: twinkle 6s ease-in-out infinite;
    pointer-events: none;
  }
}

@keyframes twinkle {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 0.7; }
}

@keyframes orbit {
  from { transform: rotate(0deg) translateX(120px) rotate(0deg); }
  to { transform: rotate(360deg) translateX(120px) rotate(-360deg); }
}

