const fs = require('fs');
const path = require('path');

function extractKeys(obj, prefix = '') {
  const keys = new Set();
  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      const nestedKeys = extractKeys(value, fullKey);
      nestedKeys.forEach(k => keys.add(k));
    } else {
      keys.add(fullKey);
    }
  }
  return keys;
}

function checkI18n() {
  const scriptPath = path.join(__dirname, '..', 'assets', 'js', 'script.js');
  const scriptContent = fs.readFileSync(scriptPath, 'utf-8');

  // Extract translations object - find the start and parse carefully
  const startIdx = scriptContent.indexOf('const translations = {');
  if (startIdx === -1) {
    console.error('Could not find translations object');
    process.exit(1);
  }

  // Find the matching closing brace
  let braceCount = 0;
  let endIdx = startIdx;
  for (let i = startIdx; i < scriptContent.length; i++) {
    if (scriptContent[i] === '{') braceCount++;
    else if (scriptContent[i] === '}') {
      braceCount--;
      if (braceCount === 0) {
        endIdx = i + 1;
        break;
      }
    }
  }

  const translationsStr = scriptContent.slice(startIdx + 'const translations = '.length, endIdx);
  const translations = eval(`(${translationsStr})`);

  const bnKeys = extractKeys(translations.bn);
  const enKeys = extractKeys(translations.en);

  console.log(`BN keys: ${bnKeys.size}`);
  console.log(`EN keys: ${enKeys.size}`);

  const missingInEn = [...bnKeys].filter(k => !enKeys.has(k));
  const missingInBn = [...enKeys].filter(k => !bnKeys.has(k));

  if (missingInEn.length > 0) {
    console.error('\nKeys missing in EN:');
    missingInEn.forEach(k => console.error(`  - ${k}`));
  }

  if (missingInBn.length > 0) {
    console.error('\nKeys missing in BN:');
    missingInBn.forEach(k => console.error(`  - ${k}`));
  }

  if (missingInEn.length === 0 && missingInBn.length === 0) {
    console.log('\n✅ i18n parity: OK');
  } else {
    process.exit(1);
  }

  // Check data-i18n attributes in HTML
  const htmlPath = path.join(__dirname, '..', 'index.html');
  const htmlContent = fs.readFileSync(htmlPath, 'utf-8');
  const i18nAttrRegex = /data-i18n=["']([^"']+)["']/g;
  const htmlKeys = new Set();
  let match;
  while ((match = i18nAttrRegex.exec(htmlContent)) !== null) {
    htmlKeys.add(match[1]);
  }

  console.log(`\nHTML data-i18n keys: ${htmlKeys.size}`);

  const missingInTranslations = [...htmlKeys].filter(k => !bnKeys.has(k) || !enKeys.has(k));
  if (missingInTranslations.length > 0) {
    console.error('\nHTML keys missing in translations:');
    missingInTranslations.forEach(k => console.error(`  - ${k}`));
    process.exit(1);
  } else {
    console.log('✅ All HTML data-i18n keys exist in both translations');
  }

  // Check data-aria-i18n attributes
  const ariaI18nAttrRegex = /data-aria-i18n=["']([^"']+)["']/g;
  const ariaKeys = new Set();
  while ((match = ariaI18nAttrRegex.exec(htmlContent)) !== null) {
    ariaKeys.add(match[1]);
  }

  console.log(`HTML data-aria-i18n keys: ${ariaKeys.size}`);
  const missingAriaKeys = [...ariaKeys].filter(k => !bnKeys.has(k) || !enKeys.has(k));
  if (missingAriaKeys.length > 0) {
    console.error('\nARIA keys missing in translations:');
    missingAriaKeys.forEach(k => console.error(`  - ${k}`));
    process.exit(1);
  } else {
    console.log('✅ All HTML data-aria-i18n keys exist in both translations');
  }
}

checkI18n();