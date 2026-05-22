const { parseDishText } = require('../../utils/importer');
const { saveCustomDish } = require('../../utils/storage');

Page({
  data: {
    sourceText: '',
    draft: null,
    mediaPath: '',
    mediaType: '',
  },

  changeText(event) {
    this.setData({ sourceText: event.detail.value });
  },

  parseText() {
    if (!this.data.sourceText.trim()) {
      wx.showToast({ title: '先粘贴菜谱文本', icon: 'none' });
      return;
    }
    const draft = parseDishText(this.data.sourceText);
    if (this.data.mediaPath) {
      draft.mediaPath = this.data.mediaPath;
      draft.mediaType = this.data.mediaType;
    }
    this.setData({ draft });
  },

  chooseImage() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      success: (res) => {
        const file = res.tempFiles && res.tempFiles[0];
        if (!file) return;
        this.setData({ mediaPath: file.tempFilePath, mediaType: 'image' });
      },
    });
  },

  chooseVideo() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['video'],
      success: (res) => {
        const file = res.tempFiles && res.tempFiles[0];
        if (!file) return;
        this.setData({ mediaPath: file.tempFilePath, mediaType: 'video' });
      },
    });
  },

  saveDish() {
    if (!this.data.draft) {
      wx.showToast({ title: '先提取菜品信息', icon: 'none' });
      return;
    }
    saveCustomDish(Object.assign({}, this.data.draft, {
      subtitle: '手动导入的私房菜',
      categoryName: '我的菜',
    }));
    wx.showToast({ title: '已加入菜品库', icon: 'success' });
    this.setData({ sourceText: '', draft: null, mediaPath: '', mediaType: '' });
    setTimeout(() => wx.switchTab({ url: '/pages/index/index' }), 450);
  },
});
