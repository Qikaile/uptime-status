// 配置
window.Config = {

  // 显示标题
  SiteName: '云生站点监测',

  // UptimeRobot Api Keys
  // 支持 Monitor-Specific 和 Read-Only
  ApiKeys: [
    'ur1078385-b9802a0868414b8a975d5038',
  ],

  // 默认显示天数（页面提供 7 / 30 / 90 天切换）
  // 免费版仅保存 60 天日志，超过部分可用率仍可获取，但故障记录可能不全
  CountDays: 90,

  // 是否显示检测站点的链接
  ShowLink: true,

  // 导航栏菜单
  Navi: [
    {
      text: '主页',
      url: 'https://tjys.tk',
      icon: '🏠'
    },
    {
      text: '博客',
      url: 'https://blog.qikaile.tk',
      icon: '📝'
    },
    {
      text: 'GitHub',
      url: 'https://github.com/qikaile/uptime-status',
      icon: '🐙'
    },
  ],
};
