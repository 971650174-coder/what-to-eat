Page({
  data: {
    msg: '今天吃什么？',
    result: '',
  },

  onLoad: function() {
    this.setData({ msg: '已加载，点击试试' });
  },

  doIt: function() {
    var list = ['点都德', '太二酸菜鱼', '海底捞', '探鱼', '陶陶居', '广州酒家'];
    var pick = list[Math.floor(Math.random() * list.length)];
    this.setData({ result: pick, msg: '去吃：' });
  },
});
