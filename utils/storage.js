const ORDER_KEY = 'moon-menu-order';
const CUSTOM_DISH_KEY = 'moon-menu-custom-dishes';

function getStorage(key, fallback) {
  try {
    const value = wx.getStorageSync(key);
    return value || fallback;
  } catch (error) {
    return fallback;
  }
}

function setStorage(key, value) {
  wx.setStorageSync(key, value);
}

function getOrder() {
  return getStorage(ORDER_KEY, []);
}

function saveOrder(order) {
  setStorage(ORDER_KEY, order);
}

function addOrderItem(item) {
  const order = getOrder();
  order.push(item);
  saveOrder(order);
  return order;
}

function removeOrderItem(id) {
  const order = getOrder().filter((item) => item.id !== id);
  saveOrder(order);
  return order;
}

function updateOrderItem(id, patch) {
  const order = getOrder().map((item) => (item.id === id ? Object.assign({}, item, patch) : item));
  saveOrder(order);
  return order;
}

function clearOrder() {
  saveOrder([]);
}

function getCustomDishes() {
  return getStorage(CUSTOM_DISH_KEY, []);
}

function saveCustomDish(dish) {
  const dishes = getCustomDishes();
  dishes.unshift(dish);
  setStorage(CUSTOM_DISH_KEY, dishes);
  return dishes;
}

module.exports = {
  addOrderItem,
  clearOrder,
  getCustomDishes,
  getOrder,
  removeOrderItem,
  saveCustomDish,
  saveOrder,
  updateOrderItem,
};
