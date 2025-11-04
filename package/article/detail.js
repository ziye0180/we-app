"use strict";
const taro = require("../../taro.js");
const vendors = require("../../vendors.js");
const common = require("../../common.js");
require("../../babelHelpers.js");
function ArticleDetailPage() {
  var _a;
  const router = taro.taroExports.useRouter();
  const [articleId, setArticleId] = taro.useState("1");
  taro.useEffect(() => {
    var _a2;
    if ((_a2 = router == null ? void 0 : router.params) == null ? void 0 : _a2.id) {
      setArticleId(router.params.id);
    }
  }, [(_a = router == null ? void 0 : router.params) == null ? void 0 : _a.id]);
  const article = taro.useMemo(() => {
    var _a2;
    return (_a2 = common.articleMap[articleId]) != null ? _a2 : common.articleMap["1"];
  }, [articleId]);
  return /* @__PURE__ */ taro.jsxs(taro.View, { className: "min-h-screen bg-[#F7F4ED] pb-20 text-[#2C2C2C]", children: [
    /* @__PURE__ */ taro.jsxs(taro.View, { className: "sticky top-0 z-10 flex items-center justify-between bg-[#F7F4ED]/95 px-4 py-3 backdrop-blur", children: [
      /* @__PURE__ */ taro.jsx(
        taro.View,
        {
          onClick: () => {
            var _a2, _b;
            return (_b = (_a2 = taro.Taro).navigateBack) == null ? void 0 : _b.call(_a2);
          },
          className: "flex h-10 w-10 items-center justify-center rounded-full bg-[#2C2C2C]/5",
          children: "←"
        }
      ),
      /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-lg font-semibold", children: "文章详情" }),
      /* @__PURE__ */ taro.jsx(taro.View, { className: "flex h-10 w-10 items-center justify-center rounded-full bg-[#2C2C2C]/5", children: "↗" })
    ] }),
    /* @__PURE__ */ taro.jsxs(taro.View, { className: "mx-auto max-w-2xl px-4 pb-20", children: [
      /* @__PURE__ */ taro.jsxs(taro.View, { className: "py-6", children: [
        /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-2xl font-bold leading-tight text-[#2C2C2C]", children: article.title }),
        /* @__PURE__ */ taro.jsxs(taro.View, { className: "mt-4 flex items-center gap-3 text-sm text-[#6B6B6B]", children: [
          /* @__PURE__ */ taro.jsx(taro.View, { className: "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#FF6B35]/10 text-[#FF6B35]", children: ":)" }),
          /* @__PURE__ */ taro.jsxs(taro.View, { children: [
            /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-base font-semibold text-[#2C2C2C]", children: article.author }),
            /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-xs text-[#6B6B6B]", children: article.date })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ taro.jsx(taro.View, { className: "overflow-hidden rounded-2xl", children: /* @__PURE__ */ taro.jsx(taro.Image, { src: article.heroImage, mode: "aspectFill", className: "h-48 w-full object-cover" }) }),
      /* @__PURE__ */ taro.jsxs(taro.View, { className: "mt-6 space-y-6 text-base leading-relaxed text-[#2C2C2C]", children: [
        /* @__PURE__ */ taro.jsxs(taro.View, { className: "inline-flex items-center gap-2 rounded-lg bg-[#FF6B35]/10 px-3 py-1.5 text-sm font-medium text-[#FF6B35]", children: [
          /* @__PURE__ */ taro.jsx(taro.Text, { children: "👁️" }),
          /* @__PURE__ */ taro.jsx(taro.Text, { children: "试看内容" })
        ] }),
        article.preview.map(
          (paragraph) => /* @__PURE__ */ taro.jsx(taro.Text, { children: paragraph }, paragraph)
        ),
        /* @__PURE__ */ taro.jsx(taro.View, { className: "overflow-hidden rounded-2xl", children: /* @__PURE__ */ taro.jsx(
          taro.Image,
          {
            src: "https://picsum.photos/800/450?random=301",
            mode: "aspectFill",
            className: "h-48 w-full object-cover"
          }
        ) })
      ] }),
      /* @__PURE__ */ taro.jsxs(taro.View, { className: "relative mt-12", children: [
        /* @__PURE__ */ taro.jsx(taro.View, { className: "pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#F7F4ED] via-[#F7F4ED]/90 to-transparent" }),
        /* @__PURE__ */ taro.jsxs(taro.View, { className: "space-y-4 blur-sm", children: [
          /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-2xl font-bold text-[#2C2C2C]", children: "解锁高级技巧" }),
          /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-base leading-relaxed text-[#6B6B6B]", children: article.lockedSummary })
        ] }),
        /* @__PURE__ */ taro.jsxs(taro.View, { className: "relative z-20 -mt-16 flex flex-col items-center justify-center rounded-2xl bg-white p-8 text-center shadow-lg", children: [
          /* @__PURE__ */ taro.jsx(taro.View, { className: "mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FF6B35]/10 text-2xl text-[#FF6B35]", children: "🔒" }),
          /* @__PURE__ */ taro.jsx(taro.Text, { className: "mb-2 text-xl font-bold text-[#2C2C2C]", children: "试看结束" }),
          /* @__PURE__ */ taro.jsx(taro.Text, { className: "mb-6 text-sm text-[#6B6B6B]", children: "订阅会员解锁全文及更多专属内容" }),
          /* @__PURE__ */ taro.jsx(vendors.Button, { className: "w-full rounded-full bg-[#FF6B35] text-white", children: "立即解锁" })
        ] })
      ] })
    ] })
  ] });
}
var config = {
  "navigationBarTitleText": "文章详情",
  "navigationBarBackgroundColor": "#F7F4ED",
  "backgroundColor": "#F7F4ED",
  "usingComponents": {
    "comp": "../../comp"
  }
};
Page(taro.createPageConfig(ArticleDetailPage, "package/article/detail", { root: { cn: [] } }, config || {}));
//# sourceMappingURL=detail.js.map
