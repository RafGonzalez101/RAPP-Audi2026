// Apply brand config (set in config.js) to the page.
const brand = window.BRAND || { name: 'Design', accent: '#e30613' };
document.documentElement.style.setProperty('--accent', brand.accent);
document.title = `${brand.name} 2026 Starter Project`;
document.getElementById('brandTitle').textContent = `${brand.name} 2026`;
document.getElementById('brandSub').textContent =
  `Starter project for the ${brand.name} 2026 design importer.`;

// Demo interaction — replace with your Figma importer logic.
const runButton = document.getElementById('runButton');
const output = document.getElementById('output');

runButton.addEventListener('click', () => {
  output.textContent =
    'Starter project loaded successfully. Replace this sample with your Figma importer logic.';
});
