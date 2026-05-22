const { buildShoppingList, formatMenuMessage } = require('../../utils/menu');
const {
  clearOrder,
  getOrder,
  removeOrderItem,
  updateOrderItem,
} = require('../../utils/storage');

Page({
  data: {
    order: [],
    shoppingList: { ingredients: [], seasonings: [] },
    message: '',
    canvasReady: false,
  },

  onShow() {
    this.refresh();
  },

  refresh() {
    const order = getOrder();
    this.setData({
      order,
      shoppingList: buildShoppingList(order),
      message: formatMenuMessage(order),
    });
  },

  changeNote(event) {
    const id = event.currentTarget.dataset.id;
    updateOrderItem(id, { note: event.detail.value });
    this.refresh();
  },

  increase(event) {
    const id = event.currentTarget.dataset.id;
    const item = this.data.order.find((entry) => entry.id === id);
    if (!item) return;
    updateOrderItem(id, { quantity: (item.quantity || 1) + 1 });
    this.refresh();
  },

  decrease(event) {
    const id = event.currentTarget.dataset.id;
    const item = this.data.order.find((entry) => entry.id === id);
    if (!item) return;
    if ((item.quantity || 1) <= 1) {
      removeOrderItem(id);
    } else {
      updateOrderItem(id, { quantity: item.quantity - 1 });
    }
    this.refresh();
  },

  remove(event) {
    removeOrderItem(event.currentTarget.dataset.id);
    this.refresh();
  },

  copyMessage() {
    wx.setClipboardData({
      data: this.data.message,
      success: () => wx.showToast({ title: '清单已复制', icon: 'success' }),
    });
  },

  clearToday() {
    wx.showModal({
      title: '清空今日菜单？',
      content: '清空后可以重新点一份。',
      confirmText: '清空',
      confirmColor: '#c45d72',
      success: (res) => {
        if (!res.confirm) return;
        clearOrder();
        this.refresh();
      },
    });
  },

  drawReceipt() {
    if (!this.data.order.length) {
      wx.showToast({ title: '先点一道菜吧', icon: 'none' });
      return;
    }

    const width = 680;
    const lineHeight = 34;
    const ingredientLines = this.data.shoppingList.ingredients.length;
    const height = 360 + this.data.order.length * 48 + ingredientLines * 42 + this.data.shoppingList.seasonings.length * 8;
    const ctx = wx.createCanvasContext('receiptCanvas', this);

    ctx.setFillStyle('#fffaf3');
    ctx.fillRect(0, 0, width, height);
    ctx.setFillStyle('#f7e6d8');
    ctx.fillRect(0, 0, width, 118);
    ctx.setFillStyle('#39271f');
    ctx.setFontSize(38);
    ctx.setTextAlign('center');
    ctx.fillText('Moon Menu', width / 2, 54);
    ctx.setFontSize(22);
    ctx.setFillStyle('#8b6c5c');
    ctx.fillText('今天也要好好吃饭', width / 2, 88);

    let y = 150;
    ctx.setTextAlign('left');
    ctx.setFillStyle('#c45d72');
    ctx.setFontSize(26);
    ctx.fillText('想吃', 44, y);
    y += 42;

    ctx.setFillStyle('#39271f');
    ctx.setFontSize(25);
    this.data.order.forEach((item, index) => {
      ctx.fillText(`${index + 1}. ${item.name} x${item.quantity || 1}`, 44, y);
      y += lineHeight;
      if (item.note) {
        ctx.setFillStyle('#8b6c5c');
        ctx.setFontSize(21);
        ctx.fillText(`备注：${item.note}`, 70, y);
        ctx.setFillStyle('#39271f');
        ctx.setFontSize(25);
        y += lineHeight;
      }
    });

    y += 18;
    ctx.setStrokeStyle('#e7cfc0');
    ctx.setLineDash([8, 8], 0);
    ctx.beginPath();
    ctx.moveTo(44, y);
    ctx.lineTo(width - 44, y);
    ctx.stroke();
    y += 42;

    ctx.setFillStyle('#c45d72');
    ctx.setFontSize(26);
    ctx.fillText('要买', 44, y);
    y += 42;
    ctx.setFillStyle('#39271f');
    ctx.setFontSize(23);
    this.data.shoppingList.ingredients.forEach((item) => {
      ctx.fillText(`${item.name}：${item.amountText}`, 44, y);
      y += 38;
    });

    y += 16;
    ctx.setFillStyle('#8b6c5c');
    ctx.setFontSize(22);
    const seasoningText = `调料：${this.data.shoppingList.seasonings.map((item) => item.name).join('、') || '暂无'}`;
    this.wrapCanvasText(ctx, seasoningText, 44, y, width - 88, 32);

    ctx.draw(false, () => {
      wx.canvasToTempFilePath({
        canvasId: 'receiptCanvas',
        width,
        height,
        destWidth: width * 2,
        destHeight: height * 2,
        success: (res) => {
          const path = res.tempFilePath;
          if (wx.showShareImageMenu) {
            wx.showShareImageMenu({ path });
          } else {
            wx.previewImage({ urls: [path] });
          }
        },
        fail: () => wx.showToast({ title: '生成失败，请复制文字版', icon: 'none' }),
      }, this);
    });
  },

  wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    let line = '';
    for (let index = 0; index < text.length; index += 1) {
      const testLine = line + text[index];
      if (ctx.measureText(testLine).width > maxWidth && line) {
        ctx.fillText(line, x, y);
        line = text[index];
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) ctx.fillText(line, x, y);
  },
});
