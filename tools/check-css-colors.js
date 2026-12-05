const fs = require('fs');
const path = require('path');

function checkCssColors(cssPath) {
  const css = fs.readFileSync(cssPath, 'utf-8');
  const lines = css.split('\n');
  let inRoot = false;
  let inDataTheme = false;
  let violations = [];
  lines.forEach((line, i) => {
    if (line.includes(':root') || line.includes('[data-theme')) { inRoot = true; inDataTheme = true; }
    if (line.trim() === '}') { inRoot = false; inDataTheme = false; }
    const hexMatches = line.match(/#[0-9a-fA-F]{3,8}/g);
    const rgbMatches = line.match(/rgba?\([^)]+\)/g);
    if ((hexMatches || rgbMatches) && !inRoot && !inDataTheme) {
      violations.push({ line: i+1, content: line.trim(), hex: hexMatches, rgb: rgbMatches });
    }
  });
  if (violations.length > 0) {
    console.log('Violations found:');
    violations.forEach(v => console.log(`  Line ${v.line}: ${v.content}`));
    return false;
  } else {
    console.log(`No hardcoded color literals found outside :root/[data-theme] in ${path.basename(cssPath)}`);
    return true;
  }
}

checkCssColors(path.join(__dirname, '..', 'assets', 'css', 'upgrade.css'));
checkCssColors(path.join(__dirname, '..', 'assets', 'css', 'style.css'));