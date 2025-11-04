"use strict";
const taro = require("../../taro.js");
const common = require("../../common.js");
const vendors = require("../../vendors.js");
require("../../babelHelpers.js");
function OverviewCard({ overview }) {
  return /* @__PURE__ */ taro.jsx(taro.View, { className: "relative flex items-center", children: /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex items-center gap-3", children: [
    /* @__PURE__ */ taro.jsx(taro.View, { className: "h-16 w-16 overflow-hidden rounded-full border-2 border-white shadow-lg", children: /* @__PURE__ */ taro.jsx(taro.Image, { src: overview.avatar, mode: "aspectFill", className: "h-full w-full", lazyLoad: true }) }),
    /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-lg font-semibold text-[#2C2C2C]", children: overview.name }),
      overview.isMember && /* @__PURE__ */ taro.jsx(
        vendors.Badge,
        {
          value: "会员",
          style: {
            ["--nutui-badge-background-color"]: "#FF6B35",
            ["--nutui-badge-color"]: "#fff",
            ["--nutui-badge-font-size"]: "11px",
            ["--nutui-badge-padding"]: "2px 8px",
            ["--nutui-badge-border-radius"]: "12px"
          }
        }
      )
    ] })
  ] }) });
}
function MembershipSummaryCard({ summary }) {
  return /* @__PURE__ */ taro.jsxs(taro.View, { className: "rounded-3xl bg-white px-5 py-6 shadow-sm", children: [
    /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex items-start gap-3", children: [
      /* @__PURE__ */ taro.jsx(taro.View, { className: "flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F1EFE9]", children: /* @__PURE__ */ taro.jsx(common.Icon, { icon: vendors.Gift, size: 20, color: "#2C2C2C", strokeWidth: 1.5 }) }),
      /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex-1 space-y-1", children: [
        /* @__PURE__ */ taro.jsxs(taro.Text, { className: "text-sm font-semibold text-[#2C2C2C]", children: [
          "签到中心",
          "\n"
        ] }),
        /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-xs leading-5 text-[#7D7D7D]", children: "月费19.9元 · 连续打卡30天 返现19.9元" })
      ] })
    ] }),
    /* @__PURE__ */ taro.jsxs(taro.View, { className: "mt-5 grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex items-center gap-3 rounded-2xl bg-[#F7F4ED] pl-0 pr-4 py-3", children: [
        /* @__PURE__ */ taro.jsx(taro.View, { className: "flex h-10 w-10 items-center justify-center rounded-xl bg-white", children: /* @__PURE__ */ taro.jsx(common.Icon, { icon: vendors.BellRing, size: 20, color: "#2C2C2C", strokeWidth: 1.5 }) }),
        /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex-1", children: [
          /* @__PURE__ */ taro.jsxs(taro.Text, { className: "text-sm font-semibold text-[#7D7D7D]", children: [
            "打卡内容",
            "\n"
          ] }),
          /* @__PURE__ */ taro.jsx(taro.Text, { className: "mt-1 text-xs text-[#2C2C2C]", children: "登录打卡" })
        ] })
      ] }),
      /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex items-center gap-3 rounded-2xl bg-[#FF6B35]/10 pl-0 pr-4 py-3", children: [
        /* @__PURE__ */ taro.jsx(taro.View, { className: "flex h-10 w-10 items-center justify-center rounded-xl bg-white", children: /* @__PURE__ */ taro.jsx(common.Icon, { icon: vendors.Clock, size: 20, color: "#2C2C2C", strokeWidth: 1.5 }) }),
        /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex-1", children: [
          /* @__PURE__ */ taro.jsxs(taro.Text, { className: "text-sm font-semibold text-[#7D7D7D]", children: [
            "连续打卡",
            "\n"
          ] }),
          /* @__PURE__ */ taro.jsxs(taro.Text, { className: "mt-1 text-xs leading-5 text-[#FF6B35]", children: [
            summary.streakDays,
            "/30 天"
          ] })
        ] })
      ] })
    ] })
  ] });
}
function TrainingCampBanner({ entry, onClick }) {
  const highlightText = entry.highlight.replace(/[|｜]/g, " · ");
  const [titleMain, titleAccent] = entry.title.split(" · ");
  return /* @__PURE__ */ taro.jsxs(
    taro.View,
    {
      className: "relative overflow-hidden rounded-3xl bg-white shadow-lg",
      onClick: () => onClick == null ? void 0 : onClick(entry),
      children: [
        /* @__PURE__ */ taro.jsx(taro.Image, { src: entry.cover, mode: "aspectFill", className: "h-36 w-full", lazyLoad: true }),
        /* @__PURE__ */ taro.jsxs(taro.View, { className: "space-y-4 px-5 py-5", children: [
          /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ taro.jsx(taro.View, { className: "flex h-8 w-8 items-center justify-center", children: /* @__PURE__ */ taro.jsx(common.Icon, { icon: vendors.Clock, size: 18, color: "#2C2C2C", strokeWidth: 1.5 }) }),
            /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-xs font-medium text-[#2C2C2C]", children: highlightText })
          ] }),
          /* @__PURE__ */ taro.jsxs(taro.View, { className: "space-y-1", children: [
            /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-lg font-semibold text-[#2C2C2C]", children: titleMain }),
            titleAccent ? /* @__PURE__ */ taro.jsxs(taro.Text, { className: "text-lg font-semibold text-[#2C2C2C]", children: [
              titleAccent,
              "\n"
            ] }) : null,
            /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-xs leading-relaxed text-[#7D7D7D]", children: entry.description })
          ] }),
          /* @__PURE__ */ taro.jsxs(taro.View, { className: "inline-flex items-center gap-1 text-xs font-semibold text-[#080200]", children: [
            /* @__PURE__ */ taro.jsx(taro.Text, { children: "立即了解" }),
            /* @__PURE__ */ taro.jsx(common.Icon, { icon: vendors.ArrowRight, size: 12, color: "#080200", strokeWidth: 1.5 })
          ] })
        ] })
      ]
    }
  );
}
function IconGridCard({ title, items, variant = "default" }) {
  const isMinimal = variant === "minimal";
  const chunk = (size) => {
    const groups = [];
    for (let i = 0; i < items.length; i += size) {
      groups.push(items.slice(i, i + size));
    }
    return groups;
  };
  return /* @__PURE__ */ taro.jsxs(
    taro.View,
    {
      className: `rounded-3xl bg-white p-4 shadow-sm ${isMinimal ? "" : "border border-[#E8E3D8]"}`,
      children: [
        /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-sm font-semibold text-[#2C2C2C]", children: title }),
        /* @__PURE__ */ taro.jsx(taro.View, { className: `mt-2 space-y-3 ${isMinimal ? "pb-1" : ""}`, children: chunk(4).map(
          (group, rowIndex) => /* @__PURE__ */ taro.jsx(
            taro.View,
            {
              className: `grid grid-cols-4 text-center ${isMinimal ? "gap-x-2 gap-y-3" : "gap-3"}`,
              children: group.map(
                (item) => /* @__PURE__ */ taro.jsxs(
                  taro.View,
                  {
                    className: `flex flex-col items-center ${isMinimal ? "gap-1.5" : "gap-2"}`,
                    onClick: () => {
                      var _a;
                      return (_a = item.onClick) == null ? void 0 : _a.call(item);
                    },
                    children: [
                      /* @__PURE__ */ taro.jsx(
                        taro.View,
                        {
                          className: `flex h-10 w-10 items-center justify-center rounded-xl ${isMinimal ? "bg-[#F1EFE9]" : "bg-[#FF6B35]/8 text-[#FF6B35]"}`,
                          children: item.icon
                        }
                      ),
                      /* @__PURE__ */ taro.jsx(
                        taro.Text,
                        {
                          className: `text-xs ${isMinimal ? "font-medium text-[#2C2C2C]" : "text-[#444]"}`,
                          children: item.label
                        }
                      ),
                      !isMinimal && item.description ? /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-[10px] text-[#A8A29A]", children: item.description }) : null
                    ]
                  },
                  item.id
                )
              )
            },
            `${title}-row-${rowIndex}`
          )
        ) })
      ]
    }
  );
}
const DEFAULT_COLOR = "#FF6B35";
const DEFAULT_SIZE = 18;
const DEFAULT_STROKE = 1.6;
const ICON_MAP = {
  Gift: ({ size = DEFAULT_SIZE, color = DEFAULT_COLOR, strokeWidth = DEFAULT_STROKE }) => /* @__PURE__ */ taro.jsx(common.Icon, { icon: vendors.Gift, size, color, strokeWidth }),
  Coupon: ({ size = DEFAULT_SIZE, color = DEFAULT_COLOR, strokeWidth = DEFAULT_STROKE }) => /* @__PURE__ */ taro.jsx(common.Icon, { icon: vendors.TicketPercent, size, color, strokeWidth }),
  Notice: ({ size = DEFAULT_SIZE, color = DEFAULT_COLOR, strokeWidth = DEFAULT_STROKE }) => /* @__PURE__ */ taro.jsx(common.Icon, { icon: vendors.BellRing, size, color, strokeWidth }),
  Service: ({ size = DEFAULT_SIZE, color = DEFAULT_COLOR, strokeWidth = DEFAULT_STROKE }) => /* @__PURE__ */ taro.jsx(common.Icon, { icon: vendors.Headset, size, color, strokeWidth }),
  Setting: ({ size = DEFAULT_SIZE, color = DEFAULT_COLOR, strokeWidth = DEFAULT_STROKE }) => /* @__PURE__ */ taro.jsx(common.Icon, { icon: vendors.Settings, size, color, strokeWidth }),
  Shield: ({ size = DEFAULT_SIZE, color = DEFAULT_COLOR, strokeWidth = DEFAULT_STROKE }) => /* @__PURE__ */ taro.jsx(common.Icon, { icon: vendors.ShieldCheck, size, color, strokeWidth }),
  Star: ({ size = DEFAULT_SIZE, color = DEFAULT_COLOR, strokeWidth = DEFAULT_STROKE }) => /* @__PURE__ */ taro.jsx(common.Icon, { icon: vendors.Star, size, color, strokeWidth }),
  Clock: ({ size = DEFAULT_SIZE, color = DEFAULT_COLOR, strokeWidth = DEFAULT_STROKE }) => /* @__PURE__ */ taro.jsx(common.Icon, { icon: vendors.Clock, size, color, strokeWidth })
};
function renderIcon(key, options) {
  var _a;
  const icon = (_a = ICON_MAP[key]) != null ? _a : ICON_MAP.Gift;
  return icon(options != null ? options : {});
}
function ProfilePage() {
  const bottomNavVisible = common.useBottomNavVisibility();
  taro.taroExports.useDidShow(() => {
    taro.Taro.hideTabBar({ animation: false }).catch(() => {
    });
  });
  return /* @__PURE__ */ taro.jsxs(taro.View, { className: "relative min-h-screen bg-[#F7F4ED] pb-[200rpx] text-[#2C2C2C]", children: [
    /* @__PURE__ */ taro.jsx(taro.View, { className: "absolute inset-x-0 top-0 h-64 -z-10 bg-gradient-to-b from-[#FF6B35]/18 via-[#FF6B35]/6 to-transparent" }),
    /* @__PURE__ */ taro.jsxs(taro.View, { className: "relative mx-auto w-full max-w-md space-y-6 px-4 pb-24 pt-18", children: [
      /* @__PURE__ */ taro.jsx(OverviewCard, { overview: common.profileOverview }),
      /* @__PURE__ */ taro.jsx(MembershipSummaryCard, { summary: common.membershipSummary }),
      /* @__PURE__ */ taro.jsx(
        TrainingCampBanner,
        {
          entry: common.trainingCampEntry,
          onClick: () => taro.Taro.navigateTo({ url: common.trainingCampEntry.url }).catch(() => {
          })
        }
      ),
      /* @__PURE__ */ taro.jsx(
        IconGridCard,
        {
          title: "我的权益",
          variant: "minimal",
          items: common.benefitGrid.map((item) => ({
            id: item.id,
            label: item.label,
            icon: renderIcon(item.icon, { size: 20, color: "#2C2C2C" }),
            onClick: item.url ? () => taro.Taro.navigateTo({ url: item.url }).catch(() => {
            }) : () => taro.Taro.showToast({ title: "权益详情开发中", icon: "none" })
          }))
        }
      ),
      /* @__PURE__ */ taro.jsx(
        IconGridCard,
        {
          title: "服务中心",
          variant: "minimal",
          items: common.serviceGrid.map((item) => ({
            id: item.id,
            label: item.label,
            icon: renderIcon(item.icon, { size: 20, color: "#2C2C2C" }),
            onClick: item.url ? () => taro.Taro.navigateTo({ url: item.url }).catch(() => {
            }) : () => taro.Taro.showToast({ title: "敬请期待", icon: "none" })
          }))
        }
      )
    ] }),
    /* @__PURE__ */ taro.jsx(common.BottomNav, { active: "profile", visible: bottomNavVisible })
  ] });
}
var config = {
  "navigationBarTitleText": "",
  "navigationStyle": "custom",
  "backgroundColor": "#F7F4ED",
  "backgroundColorTop": "#F7F4ED",
  "backgroundColorBottom": "#F7F4ED",
  "usingComponents": {
    "comp": "../../comp"
  }
};
Page(taro.createPageConfig(ProfilePage, "pages/profile/index", { root: { cn: [] } }, config || {}));
//# sourceMappingURL=index.js.map
