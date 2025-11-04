"use strict";
const taro = require("./taro.js");
const vendors = require("./vendors.js");
require("./babelHelpers.js");
const nutThemeVars = {
  // Primary palette
  "--nutui-color-primary": "var(--primary)",
  "--nutui-color-primary-stop-1": "var(--primary)",
  "--nutui-color-primary-stop-2": "var(--primary)",
  "--nutui-color-primary-light": "rgba(255, 107, 53, 0.1)",
  // Background & text
  "--nutui-white": "var(--background)",
  "--nutui-gray-1": "var(--muted)",
  "--nutui-gray-2": "var(--muted-foreground)",
  "--nutui-gray-3": "var(--border)",
  "--nutui-color-text": "var(--foreground)",
  "--nutui-color-text-disabled": "var(--muted-foreground)",
  // Button
  "--nutui-button-border-radius": "var(--radius)",
  "--nutui-button-default-border-radius": "var(--radius)",
  "--nutui-button-primary-background": "var(--primary)",
  "--nutui-button-primary-border": "var(--primary)",
  // Cell
  "--nutui-cell-background": "var(--card)",
  "--nutui-cell-border-color": "var(--border)",
  "--nutui-cell-title-color": "var(--foreground)",
  "--nutui-cell-desc-color": "var(--muted-foreground)",
  // Avatar
  "--nutui-avatar-border-radius": "var(--radius)",
  // SearchBar
  "--nutui-searchbar-background": "var(--background)",
  "--nutui-searchbar-input-background": "var(--card)",
  // Tabs
  "--nutui-tabs-titles-background-color": "transparent",
  "--nutui-tabs-tab-active-color": "var(--primary)",
  // Swiper
  "--nutui-swiper-pagination-item-active-background-color": "var(--primary)",
  // Segmented control (member zone)
  "--nutui-segmented-item-radius": "24px",
  "--nutui-segmented-background": "transparent",
  // Popup (member drawer)
  "--nutui-popup-border-radius": "48px"
};
const index = "";
function App$1({ children }) {
  taro.taroExports.useLaunch(() => {
    console.log("App launched.");
  });
  const theme = taro.useMemo(() => nutThemeVars, []);
  return /* @__PURE__ */ taro.jsx(vendors.ConfigProvider, { theme, children });
}
var config = {
  "pages": [
    "pages/index/index",
    "pages/member/index",
    "pages/profile/index"
  ],
  "subPackages": [
    {
      "root": "package",
      "pages": [
        "handbook/index",
        "checkin/index",
        "article/detail"
      ]
    }
  ],
  "tabBar": {
    "color": "#2C2C2C",
    "selectedColor": "#FF6B35",
    "backgroundColor": "#F7F4ED",
    "borderStyle": "black",
    "list": [
      {
        "pagePath": "pages/index/index",
        "text": "首页",
        "iconPath": "assets/tabbar/index.png",
        "selectedIconPath": "assets/tabbar/index.png"
      },
      {
        "pagePath": "pages/member/index",
        "text": "会员专区",
        "iconPath": "assets/tabbar/member.png",
        "selectedIconPath": "assets/tabbar/member.png"
      },
      {
        "pagePath": "pages/profile/index",
        "text": "我的",
        "iconPath": "assets/tabbar/profile.png",
        "selectedIconPath": "assets/tabbar/profile.png"
      }
    ]
  },
  "window": {
    "backgroundTextStyle": "light",
    "navigationBarBackgroundColor": "#F7F4ED",
    "navigationBarTitleText": "AI觉醒派",
    "navigationBarTextStyle": "black"
  }
};
taro.taroWindowProvider.__taroAppConfig = config;
App(taro.createReactApp(App$1, taro.React, taro.index, config));
taro.taroExports.initPxTransform({
  designWidth: function designWidth(input) {
    if (typeof input === "object" && input && "file" in input && typeof input.file === "string") {
      if (input.file.replace(/\\+/g, "/").indexOf("@nutui") > -1) {
        return 375;
      }
    }
    return 750;
  },
  deviceRatio: { "375": 2, "640": 1.17, "750": 1, "828": 0.905 }
});
//# sourceMappingURL=app.js.map
