const fs = require('fs');
const html = fs.readFileSync('D:\\Projects\\loiloi\\portfolio\\index.html', 'utf-8');

// Extract all IDs
const idRegex = /id=["']([^"']+)["']/g;
const ids = new Set();
let match;
while ((match = idRegex.exec(html)) !== null) {
  ids.add(match[1]);
}
console.log('Total IDs found:', ids.size);

// Check aria-controls
const ariaControlsRegex = /aria-controls=["']([^"']+)["']/g;
const ariaControls = new Set();
while ((match = ariaControlsRegex.exec(html)) !== null) {
  ariaControls.add(match[1]);
}
console.log('aria-controls refs:', ariaControls.size);
const missingControls = [...ariaControls].filter(id => !ids.has(id));
if (missingControls.length > 0) {
  console.log('MISSING aria-controls targets:', missingControls);
} else {
  console.log('All aria-controls targets exist');
}

// Check aria-labelledby
const ariaLabelledbyRegex = /aria-labelledby=["']([^"']+)["']/g;
const ariaLabelledby = new Set();
while ((match = ariaLabelledbyRegex.exec(html)) !== null) {
  ariaLabelledby.add(match[1]);
}
console.log('aria-labelledby refs:', ariaLabelledby.size);
const missingLabelledby = [...ariaLabelledby].filter(id => !ids.has(id));
if (missingLabelledby.length > 0) {
  console.log('MISSING aria-labelledby targets:', missingLabelledby);
} else {
  console.log('All aria-labelledby targets exist');
}

// Check href='#...'
const hrefHashRegex = /href=["']#([^"']+)["']/g;
const hrefHashes = new Set();
while ((match = hrefHashRegex.exec(html)) !== null) {
  hrefHashes.add(match[1]);
}
console.log('href # refs:', hrefHashes.size);
const missingHrefs = [...hrefHashes].filter(id => !ids.has(id));
if (missingHrefs.length > 0) {
  console.log('MISSING href # targets:', missingHrefs);
} else {
  console.log('All href # targets exist');
}