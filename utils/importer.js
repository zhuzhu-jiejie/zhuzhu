function splitList(value) {
  return value
    .split(/[，,、;；\n]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseIngredient(raw) {
  const trimmed = raw.trim();
  const match = trimmed.match(/^(.+?)(\d+(?:\.\d+)?\s*(?:g|kg|ml|l|克|斤|个|颗|块|瓣|根|片|勺|包|杯|只|枚|把|少许|适量)?)$/i);
  if (!match) {
    return { name: trimmed, amount: '适量' };
  }
  return {
    name: match[1].trim(),
    amount: match[2].replace(/\s+/g, ''),
  };
}

function pickSection(text, labels) {
  for (const label of labels) {
    const pattern = new RegExp(`${label}[：:]\\s*([^\\n]+)`);
    const match = text.match(pattern);
    if (match) return match[1].trim();
  }
  return '';
}

function parseDishText(text) {
  const normalized = text.replace(/\r/g, '').trim();
  const name = pickSection(normalized, ['菜名', '名称', '名字']) || normalized.split('\n')[0].trim() || '未命名菜品';
  const ingredientText = pickSection(normalized, ['食材', '原料', '材料']);
  const seasoningText = pickSection(normalized, ['调料', '调味', '酱料']);
  const methodText = pickSection(normalized, ['做法', '步骤', '制作']);

  return {
    id: `custom-${Date.now()}`,
    name,
    category: 'custom',
    ingredients: splitList(ingredientText).map(parseIngredient),
    seasonings: splitList(seasoningText),
    method: splitList(methodText),
    imageTone: 'custom',
    sourceText: text,
  };
}

module.exports = {
  parseDishText,
};
