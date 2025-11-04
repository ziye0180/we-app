"use strict";
const taro = require("../../taro.js");
const vendors = require("../../vendors.js");
const common = require("../../common.js");
require("../../babelHelpers.js");
function HandbookPage() {
  return /* @__PURE__ */ taro.jsxs(taro.View, { className: "min-h-screen bg-[#F7F4ED] pb-10 text-[#2C2C2C]", children: [
    /* @__PURE__ */ taro.jsx(taro.View, { className: "sticky top-0 z-10 border-b border-[#E8E3D8] bg-[#F7F4ED]/95 px-4 py-3 backdrop-blur", children: /* @__PURE__ */ taro.jsxs(taro.View, { className: "mx-auto flex w-full max-w-md items-center justify-between", children: [
      /* @__PURE__ */ taro.jsx(
        taro.View,
        {
          className: "rounded-full px-3 py-1 text-sm text-[#FF6B35]",
          onClick: () => {
            var _a, _b;
            return (_b = (_a = taro.Taro).navigateBack) == null ? void 0 : _b.call(_a);
          },
          children: "← 返回"
        }
      ),
      /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-lg font-semibold", children: "AI实操手册" }),
      /* @__PURE__ */ taro.jsx(taro.View, { className: "w-10" })
    ] }) }),
    /* @__PURE__ */ taro.jsxs(taro.View, { className: "mx-auto max-w-md px-4 py-4", children: [
      /* @__PURE__ */ taro.jsxs(taro.View, { className: "mb-6 flex items-center justify-between", children: [
        /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ taro.jsx(
            vendors.Button,
            {
              type: "primary",
              plain: true,
              className: "h-8 rounded-full bg-[#FF6B35]/10 px-4 text-sm font-medium text-[#FF6B35]",
              children: "综合排序 ⌄"
            }
          ),
          /* @__PURE__ */ taro.jsx(
            vendors.Button,
            {
              type: "default",
              plain: true,
              className: "h-8 rounded-full border border-[#E8E3D8] bg-white px-4 text-sm font-medium text-[#6B6B6B]",
              children: "筛选 ▢"
            }
          )
        ] }),
        /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-sm text-[#6B6B6B]", children: "共 128 篇" })
      ] }),
      /* @__PURE__ */ taro.jsx(taro.View, { className: "space-y-6", children: common.handbooks.map(
        (handbook) => /* @__PURE__ */ taro.jsxs(
          taro.View,
          {
            className: "rounded-xl border border-[#E8E3D8] bg-white p-6 shadow-sm",
            onClick: () => taro.Taro.navigateTo({ url: `/pages/article/detail?id=${handbook.id}` }),
            children: [
              /* @__PURE__ */ taro.jsx(taro.Text, { className: "mb-3 text-base font-bold leading-snug text-[#2C2C2C]", children: handbook.title }),
              /* @__PURE__ */ taro.jsx(taro.Text, { className: "mb-4 line-clamp-2 text-sm leading-relaxed text-[#6B6B6B]", children: handbook.description }),
              /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ taro.jsx(taro.View, { className: "flex flex-wrap items-center gap-2", children: handbook.tags.map(
                  (tag) => /* @__PURE__ */ taro.jsx(
                    taro.Text,
                    {
                      className: `inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${tag.colorClass}`,
                      children: tag.label
                    },
                    tag.label
                  )
                ) }),
                /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex items-center gap-3 text-xs text-[#7A7A7A]", children: [
                  /* @__PURE__ */ taro.jsxs(taro.Text, { children: [
                    "👀 ",
                    handbook.views
                  ] }),
                  /* @__PURE__ */ taro.jsxs(taro.Text, { children: [
                    "❤️ ",
                    handbook.likes
                  ] })
                ] })
              ] })
            ]
          },
          handbook.id
        )
      ) })
    ] })
  ] });
}
var config = {
  "navigationBarTitleText": "AI实操手册",
  "navigationBarBackgroundColor": "#F7F4ED",
  "backgroundColor": "#F7F4ED",
  "usingComponents": {
    "comp": "../../comp"
  }
};
Page(taro.createPageConfig(HandbookPage, "package/handbook/index", { root: { cn: [] } }, config || {}));
//# sourceMappingURL=index.js.map
