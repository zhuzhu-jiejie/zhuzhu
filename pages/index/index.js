const { categories, dishes: builtInDishes } = require('../../data/dishes');
const { createOrderItem } = require('../../utils/menu');
const { addOrderItem, getCustomDishes } = require('../../utils/storage');

Page({
  data: {
    activeCategory: 'all',
    activeCategoryName: '全部',
    categories,
    dishes: [],
    visibleDishes: [],
    orderCount: 0,
  },

  onShow() {
    const customDishes = getCustomDishes();
    const dishes = builtInDishes.concat(customDishes);
    this.setData({
      dishes,
      visibleDishes: this.filterDishes(dishes, this.data.activeCategory),
      orderCount: require('../../utils/storage').getOrder().length,
    });
  },

  filterDishes(dishes, category) {
    if (category === 'all') return dishes;
    return dishes.filter((dish) => dish.category === category);
  },

  switchCategory(event) {
    const category = event.currentTarget.dataset.category;
    const matched = this.data.categories.find((item) => item.id === category);
    this.setData({
      activeCategory: category,
      activeCategoryName: matched ? matched.name : '全部',
      visibleDishes: this.filterDishes(this.data.dishes, category),
    });
  },

  addDish(event) {
    const dishId = event.currentTarget.dataset.id;
    const dish = this.data.dishes.find((item) => item.id === dishId);
    if (!dish) return;

    const order = addOrderItem(createOrderItem(dish));
    this.setData({ orderCount: order.length });
    wx.showToast({
      title: '已加入今日菜单',
      icon: 'success',
    });
  },

  goToday() {
    wx.switchTab({ url: '/pages/today/today' });
  },

  goRandom() {
    wx.switchTab({ url: '/pages/random/random' });
  },

  goAdd() {
    wx.switchTab({ url: '/pages/add/add' });
  },
});
