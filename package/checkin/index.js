"use strict";
const taro = require("../../taro.js");
const vendors = require("../../vendors.js");
const common = require("../../common.js");
require("../../babelHelpers.js");
function CheckinHeader({ title }) {
  return /* @__PURE__ */ taro.jsx(taro.View, { className: "sticky top-0 z-10 bg-[#F7F4ED]/90 px-4 py-3 backdrop-blur", children: /* @__PURE__ */ taro.jsxs(taro.View, { className: "mx-auto flex w-full max-w-md items-center justify-between", children: [
    /* @__PURE__ */ taro.jsx(
      taro.View,
      {
        className: "rounded-full px-3 py-1 text-sm text-[#FF6B35]",
        onClick: () => taro.Taro.navigateBack().catch(() => {
        }),
        children: "← 返回"
      }
    ),
    /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-lg font-semibold", children: title }),
    /* @__PURE__ */ taro.jsx(taro.View, { className: "w-12" })
  ] }) });
}
function CheckinProgressCard({
  stats,
  monthLabel,
  weekLabels,
  checkedDays,
  missedDay,
  currentDay,
  targetDay,
  futureDays
}) {
  return /* @__PURE__ */ taro.jsxs(taro.View, { className: "space-y-5 rounded-2xl border border-[#E8E3D8] bg-white p-5 shadow-sm", children: [
    /* @__PURE__ */ taro.jsx(taro.View, { className: "grid grid-cols-3 gap-4 text-center", children: stats.map(
      (stat) => /* @__PURE__ */ taro.jsxs(taro.View, { children: [
        /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-xs font-medium text-[#6B6B6B]", children: stat.label }),
        /* @__PURE__ */ taro.jsx(
          taro.Text,
          {
            className: `text-lg font-bold ${stat.highlight ? "text-[#FF6B35]" : "text-[#2C2C2C]"}`,
            children: stat.value
          }
        )
      ] }, stat.label)
    ) }),
    /* @__PURE__ */ taro.jsxs(taro.View, { children: [
      /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex items-center justify-between pb-3", children: [
        /* @__PURE__ */ taro.jsx(taro.View, { className: "flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F4ED] text-[#2C2C2C]", children: "‹" }),
        /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-base font-bold", children: monthLabel }),
        /* @__PURE__ */ taro.jsx(taro.View, { className: "flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F4ED] text-[#2C2C2C]", children: "›" })
      ] }),
      /* @__PURE__ */ taro.jsxs(taro.View, { className: "grid grid-cols-7 gap-y-2 text-center", children: [
        weekLabels.map(
          (label) => /* @__PURE__ */ taro.jsx(
            taro.Text,
            {
              className: "flex h-10 items-center justify-center text-xs font-bold text-[#6B6B6B]",
              children: label
            },
            label
          )
        ),
        /* @__PURE__ */ taro.jsx(taro.View, { className: "col-start-5 h-10" }),
        checkedDays.map(
          (day) => /* @__PURE__ */ taro.jsx(
            taro.View,
            {
              className: "flex h-10 items-center justify-center text-green-500",
              children: "✅"
            },
            `checked-${day}`
          )
        ),
        typeof missedDay === "number" && /* @__PURE__ */ taro.jsx(taro.View, { className: "flex h-10 items-center justify-center text-red-500", children: "✖️" }),
        /* @__PURE__ */ taro.jsx(taro.View, { className: "flex h-10 items-center justify-center", children: /* @__PURE__ */ taro.jsx(taro.View, { className: "flex h-8 w-8 items-center justify-center rounded-full bg-[#FF6B35] text-sm font-medium text-white", children: currentDay }) }),
        typeof targetDay === "number" && /* @__PURE__ */ taro.jsx(taro.View, { className: "flex h-10 items-center justify-center", children: /* @__PURE__ */ taro.jsx(taro.View, { className: "flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#FF6B35] text-sm font-medium text-[#FF6B35]", children: targetDay }) }),
        futureDays.map(
          (day) => /* @__PURE__ */ taro.jsx(
            taro.View,
            {
              className: "flex h-10 items-center justify-center text-sm text-[#6B6B6B]/50",
              children: day
            },
            `future-${day}`
          )
        )
      ] })
    ] })
  ] });
}
function CheckinRulesCard({ rules }) {
  return /* @__PURE__ */ taro.jsxs(taro.View, { className: "rounded-2xl border border-[#E8E3D8] bg-white p-5 shadow-sm", children: [
    /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-base font-bold", children: "规则与条款" }),
      /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-xl text-[#6B6B6B]", children: "⌄" })
    ] }),
    /* @__PURE__ */ taro.jsx(taro.View, { className: "mt-4 space-y-2 text-sm text-[#6B6B6B]", children: rules.map(
      (rule) => /* @__PURE__ */ taro.jsx(taro.Text, { children: rule }, rule)
    ) })
  ] });
}
function CheckinStepsCard({ steps }) {
  return /* @__PURE__ */ taro.jsxs(taro.View, { className: "rounded-2xl border border-[#E8E3D8] bg-white p-5 shadow-sm", children: [
    /* @__PURE__ */ taro.jsx(taro.Text, { className: "mb-4 block text-base font-bold", children: "如何参与" }),
    /* @__PURE__ */ taro.jsx(taro.View, { className: "space-y-4", children: steps.map(
      (step) => /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex items-start gap-4", children: [
        /* @__PURE__ */ taro.jsx(taro.View, { className: "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#FF6B35]/10 text-base", children: step.emoji }),
        /* @__PURE__ */ taro.jsxs(taro.View, { children: [
          /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-sm font-semibold text-[#2C2C2C]", children: step.title }),
          /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-xs text-[#6B6B6B]", children: step.description })
        ] })
      ] }, step.title)
    ) })
  ] });
}
function CommunityInviteCard({ image, title, description }) {
  return /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex flex-col items-center gap-4 rounded-2xl border border-[#E8E3D8] bg-white p-6 shadow-sm", children: [
    /* @__PURE__ */ taro.jsx(taro.Image, { src: image, mode: "aspectFill", className: "h-32 w-32 rounded-lg" }),
    /* @__PURE__ */ taro.jsxs(taro.View, { className: "text-center", children: [
      /* @__PURE__ */ taro.jsx(taro.Text, { className: "font-semibold text-[#2C2C2C]", children: title }),
      /* @__PURE__ */ taro.jsx(taro.Text, { className: "mt-1 text-sm text-[#6B6B6B]", children: description })
    ] })
  ] });
}
const CHECKIN_STATS = [
  { label: "已打卡", value: "15 天" },
  { label: "连续天数", value: "7 天" },
  { label: "已获返现", value: "¥50.00", highlight: true }
];
function CheckinPage() {
  return /* @__PURE__ */ taro.jsxs(taro.View, { className: "min-h-screen bg-[#F7F4ED] pb-24 text-[#2C2C2C]", children: [
    /* @__PURE__ */ taro.jsx(CheckinHeader, { title: "打卡返现" }),
    /* @__PURE__ */ taro.jsxs(taro.View, { className: "mx-auto max-w-md px-4 py-6 space-y-6", children: [
      /* @__PURE__ */ taro.jsx(
        CheckinProgressCard,
        {
          stats: CHECKIN_STATS,
          monthLabel: "2024年8月",
          weekLabels: common.weekLabels,
          checkedDays: common.checkedDays,
          missedDay: 0,
          currentDay: 4,
          targetDay: 5,
          futureDays: common.futureDays
        }
      ),
      /* @__PURE__ */ taro.jsx(CheckinStepsCard, { steps: common.checkinSteps }),
      /* @__PURE__ */ taro.jsx(CheckinRulesCard, { rules: common.checkinRules }),
      /* @__PURE__ */ taro.jsx(
        CommunityInviteCard,
        {
          image: "https://picsum.photos/300/300?random=401",
          title: "加入学习社群",
          description: "扫描二维码，与同学们共同进步"
        }
      )
    ] }),
    /* @__PURE__ */ taro.jsx(taro.View, { className: "fixed bottom-0 left-0 right-0 mx-auto max-w-lg border-t border-[#E8E3D8] bg-[#F7F4ED]/95 p-4 backdrop-blur", children: /* @__PURE__ */ taro.jsxs(vendors.Button, { className: "flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#FF6B35] text-base font-semibold text-white shadow-lg", children: [
      "✅",
      /* @__PURE__ */ taro.jsx(taro.Text, { children: "今日打卡" })
    ] }) })
  ] });
}
var config = {
  "navigationBarTitleText": "打卡返现",
  "navigationBarBackgroundColor": "#F7F4ED",
  "backgroundColor": "#F7F4ED",
  "usingComponents": {
    "comp": "../../comp"
  }
};
Page(taro.createPageConfig(CheckinPage, "package/checkin/index", { root: { cn: [] } }, config || {}));
//# sourceMappingURL=index.js.map
