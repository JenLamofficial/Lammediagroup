// Values come from the Lam Media Group brand kit (tokens.json). Loaded right after the Tailwind script on every main page.
tailwind.config = { theme: {
  colors: {
    transparent: 'transparent', surface: '#ffffff', raised: '#f6f5f3', stone: '#eceae6',
    ink: '#0b0b0c', 'ink-muted': '#505057', 'ink-subtle': '#66666d', line: '#dedcd7', 'line-strong': '#7c7c83',
    panel: '#0b0b0c', 'on-panel': '#ffffff', 'on-panel-muted': '#b4b4bb',
    accent: '#1f4d3a', 'accent-ink': '#1a4332', 'accent-on-panel': '#86c4a8'
  },
  spacing: { 0: '0', 1: '4px', 2: '8px', 3: '12px', 4: '16px', 5: '24px', 6: '32px', 7: '48px', 8: '64px', 9: '96px', 10: '128px' },
  borderRadius: { none: '0', sm: '2px', md: '4px' },
  fontFamily: { display: ['"Libre Caslon Text"', 'Georgia', '"Times New Roman"', 'serif'], sans: ['Jost', '"Helvetica Neue"', 'Arial', 'sans-serif'] }
} };
