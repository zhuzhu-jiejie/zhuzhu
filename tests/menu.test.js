const test = require('node:test');
const assert = require('node:assert/strict');

const {
  buildShoppingList,
  createOrderItem,
  createRandomMeal,
  formatMenuMessage,
} = require('../utils/menu');
const { parseDishText } = require('../utils/importer');

const dishes = [
  {
    id: 'tomato-beef',
    name: '番茄牛腩',
    category: 'chinese',
    ingredients: [
      { name: '牛腩', amount: '500g' },
      { name: '番茄', amount: '3个' },
    ],
    seasonings: ['生抽', '冰糖', '盐'],
  },
  {
    id: 'mango-sago',
    name: '杨枝甘露',
    category: 'dessert',
    ingredients: [
      { name: '芒果', amount: '2个' },
      { name: '椰浆', amount: '200ml' },
    ],
    seasonings: ['糖'],
  },
  {
    id: 'lemon-tea',
    name: '柠檬红茶',
    category: 'drink',
    ingredients: [
      { name: '柠檬', amount: '1个' },
      { name: '红茶', amount: '1包' },
    ],
    seasonings: ['蜂蜜'],
  },
  {
    id: 'steak-pasta',
    name: '黑椒牛排意面',
    category: 'western',
    ingredients: [
      { name: '牛排', amount: '1块' },
      { name: '意面', amount: '120g' },
    ],
    seasonings: ['黑胡椒', '黄油'],
  },
];

test('buildShoppingList merges ingredients and keeps dish references', () => {
  const order = [
    createOrderItem(dishes[0], { quantity: 2, note: '多一点汤汁' }),
    createOrderItem(dishes[1]),
  ];

  const list = buildShoppingList(order);

  assert.deepEqual(list.ingredients.find((item) => item.name === '番茄'), {
    name: '番茄',
    amountText: '3个 x 2',
    dishes: ['番茄牛腩'],
  });
  assert.deepEqual(list.seasonings.map((item) => item.name), ['冰糖', '生抽', '糖', '盐']);
});

test('createRandomMeal returns one main, one sweet, and one drink when available', () => {
  const meal = createRandomMeal(dishes, () => 0);

  assert.equal(meal.length, 3);
  assert.deepEqual(
    meal.map((dish) => dish.name),
    ['番茄牛腩', '杨枝甘露', '柠檬红茶'],
  );
});

test('formatMenuMessage includes menu, notes, ingredients, and seasonings', () => {
  const order = [createOrderItem(dishes[0], { quantity: 1, note: '不要太甜' })];

  const message = formatMenuMessage(order);

  assert.match(message, /今日 Moon Menu/);
  assert.match(message, /番茄牛腩 x1/);
  assert.match(message, /备注：不要太甜/);
  assert.match(message, /牛腩：500g/);
  assert.match(message, /调料：冰糖、生抽、盐/);
});

test('parseDishText extracts dish name, ingredients, seasonings, and method', () => {
  const parsed = parseDishText(`
菜名：蒜蓉西兰花
食材：西兰花1颗，蒜4瓣
调料：盐，蚝油
做法：西兰花焯水；蒜末爆香；加入西兰花和蚝油翻炒。
`);

  assert.equal(parsed.name, '蒜蓉西兰花');
  assert.deepEqual(parsed.ingredients, [
    { name: '西兰花', amount: '1颗' },
    { name: '蒜', amount: '4瓣' },
  ]);
  assert.deepEqual(parsed.seasonings, ['盐', '蚝油']);
  assert.equal(parsed.method.length, 3);
});
