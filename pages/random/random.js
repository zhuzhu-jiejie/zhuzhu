const { dishes: builtInDishes } = require('../../data/dishes');
const { createOrderItem, createRandomMeal } = require('../../utils/menu');
const { addOrderItem, getCustomDishes } = require('../../utils/storage');

Page({
  data: {
    meal: [],
  },

  onShow() {
    if (!this.data.meal.length) this.roll();
  },

  roll() {
    const dishes = builtInDishes.concat(getCustomDishes());
    this.setData({ meal: createRandomMeal(dishes) });
  },

  addMeal() {
    if (!this.data.meal.length) return;
    this.data.meal.forEach((dish) => addOrderItem(createOrderItem(dish)));
    wx.showToast({ title: '已加入今日菜单', icon: 'success' });
    setTimeout(() => wx.switchTab({ url: '/pages/today/today' }), 450);
  },
});
