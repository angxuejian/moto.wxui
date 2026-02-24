// pages/Ex-Pages/keyboard/keyboard.js
const app = getApp()
Page({

  /**
   * 页面的初始数据
   */
  data: {
    pagePaddingTop: 10, // page padding top
    touchBarHeight: app.globalData.touchBarHeight, // 手机底部touchbar高度
    keyboardHeight: 0, // 键盘高度
    textareaHeight: 0, // textarea高度
    textareaContainerPadding: 10, // .textar-container padding(top & bottom)
    contentContainerMarginBottom: 20, // .content-container margin-bottom
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad() {
    this.onKeyboardHeightChange()
  },

  // 监听键盘高度
  onKeyboardHeightChange: function() {
    wx.onKeyboardHeightChange((res) => {
      if (res.height > 0) {
        this.setData({
          keyboardHeight: res.height,
          touchBarHeight: 0
        });
      } else {
        this.setData({
          keyboardHeight: 0,
          touchBarHeight: app.globalData.touchBarHeight
        });
      }
    });
  },

  onLineChangeCallback: function (event) {

    if (event.detail.height > 100) return;
    this.data.textareaHeight = event.detail.height
    if (!this.data.sendHeight) {
      this.data.sendHeight = this.data.textareaHeight
    }
    this.setData({
      textareaHeight: this.data.textareaHeight,
    })
  },




  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {
   
  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {
    wx.offKeyboardHeightChange();
  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})