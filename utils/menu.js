function createOrderItem(dish, options = {}) {
  return {
    id: `${dish.id}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    dishId: dish.id,
    name: dish.name,
    category: dish.category,
    ingredients: dish.ingredients || [],
    seasonings: dish.seasonings || [],
    method: dish.method || [],
    imageTone: dish.imageTone || 'warm',
    quantity: options.quantity || 1,
    note: options.note || '',
  };
}

function buildShoppingList(orderItems) {
  const ingredientsMap = new Map();
  const seasoningMap = new Map();

  orderItems.forEach((item) => {
    const quantity = item.quantity || 1;
    (item.ingredients || []).forEach((ingredient) => {
      const key = ingredient.name;
      const existing = ingredientsMap.get(key) || {
        name: ingredient.name,
        amountText: '',
        dishes: [],
      };

      const amount = ingredient.amount || '适量';
      const amountText = quantity > 1 ? `${amount} x ${quantity}` : amount;
      existing.amountText = existing.amountText
        ? `${existing.amountText}；${amountText}`
        : amountText;

      if (!existing.dishes.includes(item.name)) {
        existing.dishes.push(item.name);
      }
      ingredientsMap.set(key, existing);
    });

    (item.seasonings || []).forEach((seasoning) => {
      const name = typeof seasoning === 'string' ? seasoning : seasoning.name;
      if (!name) return;
      const existing = seasoningMap.get(name) || { name, dishes: [] };
      if (!existing.dishes.includes(item.name)) {
        existing.dishes.push(item.name);
      }
      seasoningMap.set(name, existing);
    });
  });

  return {
    ingredients: Array.from(ingredientsMap.values()).sort((a, b) => a.name.localeCompare(b.name, 'zh-Hans-CN')),
    seasonings: Array.from(seasoningMap.values()).sort((a, b) => a.name.localeCompare(b.name, 'zh-Hans-CN')),
  };
}

function createRandomMeal(dishes, random = Math.random) {
  const mainCategories = ['chinese', 'western'];
  const pickFrom = (list) => {
    if (!list.length) return null;
    return list[Math.floor(random() * list.length)];
  };

  const mains = dishes.filter((dish) => mainCategories.includes(dish.category));
  const desserts = dishes.filter((dish) => dish.category === 'dessert');
  const drinks = dishes.filter((dish) => dish.category === 'drink');

  return [pickFrom(mains), pickFrom(desserts), pickFrom(drinks)].filter(Boolean);
}

function formatMenuMessage(orderItems) {
  const shoppingList = buildShoppingList(orderItems);
  const lines = ['今日 Moon Menu', ''];

  lines.push('想吃：');
  if (orderItems.length === 0) {
    lines.push('还没有点菜。');
  } else {
    orderItems.forEach((item, index) => {
      lines.push(`${index + 1}. ${item.name} x${item.quantity || 1}`);
      if (item.note) lines.push(`   备注：${item.note}`);
    });
  }

  lines.push('', '要买：');
  if (shoppingList.ingredients.length === 0) {
    lines.push('暂无食材。');
  } else {
    shoppingList.ingredients.forEach((item) => {
      lines.push(`${item.name}：${item.amountText}`);
    });
  }

  lines.push('');
  lines.push(`调料：${shoppingList.seasonings.map((item) => item.name).join('、') || '暂无'}`);
  lines.push('', '来自 Moon Menu 小白专属菜单');

  return lines.join('\n');
}

module.exports = {
  buildShoppingList,
  createOrderItem,
  createRandomMeal,
  formatMenuMessage,
};
