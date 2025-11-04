"use strict";
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
const taro = require("../../taro.js");
const common = require("../../common.js");
const vendors = require("../../vendors.js");
require("../../babelHelpers.js");
function MemberTabs({ tabs, value, onChange }) {
  return /* @__PURE__ */ taro.jsx(taro.View, { className: "px-4 pb-3 pt-12", children: /* @__PURE__ */ taro.jsx(
    taro.View,
    {
      className: "flex items-center gap-2 rounded-full p-1.5",
      style: {
        backgroundColor: "#E8E8E8"
      },
      children: tabs.map((tab) => {
        const isActive = tab.key === value;
        return /* @__PURE__ */ taro.jsx(
          common.Button,
          {
            variant: "capsule",
            size: "sm",
            active: isActive,
            onClick: () => onChange(tab.key),
            className: "min-h-9 flex-1 text-sm",
            style: {
              backgroundColor: isActive ? "#1E2A3A" : "transparent",
              color: isActive ? "#FFFFFF" : "#5B5B5B",
              boxShadow: isActive ? "0 2px 8px rgba(30,42,58,0.2)" : "none"
            },
            children: tab.label
          },
          tab.key
        );
      })
    }
  ) });
}
function MemberHeroBanner({ hero }) {
  return /* @__PURE__ */ taro.jsx(taro.View, { className: "px-4 pt-4", children: /* @__PURE__ */ taro.jsxs(
    taro.View,
    {
      className: "flex items-center gap-4 px-6 py-6",
      style: {
        backgroundColor: "#FFFFFF",
        borderRadius: "48px"
      },
      children: [
        /* @__PURE__ */ taro.jsx(taro.Image, { src: hero.avatar, mode: "aspectFill", className: "h-14 w-14 shrink-0 rounded-full" }),
        /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex-1 space-y-1", children: [
          /* @__PURE__ */ taro.jsx(taro.Text, { className: "block text-base font-bold", style: { color: "#2C2C2C" }, children: hero.title }),
          /* @__PURE__ */ taro.jsx(taro.Text, { className: "block text-sm leading-5", style: { color: "#6B7280" }, children: hero.description })
        ] })
      ]
    }
  ) });
}
function MemberHighlightCard({ highlight, onClick }) {
  var _a, _b;
  const metaText = (_b = (_a = highlight.meta) == null ? void 0 : _a.map((item) => `${item.value}`).join(" • ")) != null ? _b : "";
  return /* @__PURE__ */ taro.jsx(taro.View, { className: "px-4 pt-6", children: /* @__PURE__ */ taro.jsxs(
    taro.View,
    {
      className: "relative overflow-hidden",
      onClick: () => onClick == null ? void 0 : onClick(highlight),
      style: { borderRadius: "48px" },
      children: [
        /* @__PURE__ */ taro.jsx(
          taro.Image,
          {
            src: highlight.image,
            mode: "aspectFill",
            className: "h-[216px] w-full",
            style: { backgroundColor: "#E8E3D8" }
          }
        ),
        /* @__PURE__ */ taro.jsx(
          taro.View,
          {
            className: "absolute inset-0",
            style: {
              background: "linear-gradient(to top, rgba(24,24,24,0.68) 0%, rgba(22,22,22,0.35) 40%, transparent 100%)"
            }
          }
        ),
        /* @__PURE__ */ taro.jsx(taro.View, { className: "absolute right-4 top-4", children: /* @__PURE__ */ taro.jsx(
          taro.View,
          {
            className: "rounded-full px-4 py-2",
            style: {
              backgroundColor: "rgba(255,255,255,0.2)",
              borderWidth: 1,
              borderColor: "rgba(255,255,255,0.3)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)"
            },
            children: /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-sm font-semibold", style: { color: "#FFFFFF" }, children: highlight.badge })
          }
        ) }),
        /* @__PURE__ */ taro.jsxs(taro.View, { className: "absolute inset-x-0 bottom-0 space-y-3 px-6 pb-8", children: [
          /* @__PURE__ */ taro.jsx(taro.Text, { className: "block text-[26px] font-bold leading-[34px]", style: { color: "#FFFFFF" }, children: highlight.title }),
          /* @__PURE__ */ taro.jsxs(taro.Text, { className: "block text-sm", style: { color: "rgba(255,255,255,0.9)" }, children: [
            highlight.description,
            metaText ? ` • ${metaText}` : ""
          ] })
        ] }),
        highlight.locked ? /* @__PURE__ */ taro.jsx(
          taro.View,
          {
            className: "absolute inset-0 flex flex-col items-center justify-center",
            style: {
              backgroundColor: "rgba(0,0,0,0.45)",
              backdropFilter: "blur(2px)",
              WebkitBackdropFilter: "blur(2px)"
            },
            children: /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-sm font-semibold", style: { color: "#FFFFFF" }, children: "升级会员后解锁" })
          }
        ) : null
      ]
    }
  ) });
}
function MemberFilterBar({
  filters,
  activeId,
  onSelect,
  onOpenDrawer
}) {
  const [maxVisible, setMaxVisible] = taro.useState(3);
  const computeMaxVisible = taro.useCallback(() => {
    if (!filters.length)
      return;
    const windowWidth = (() => {
      if (typeof taro.Taro.getWindowInfo === "function") {
        try {
          return taro.Taro.getWindowInfo().windowWidth;
        } catch (error) {
        }
      }
      const info = taro.Taro.getSystemInfoSync();
      return info.windowWidth;
    })();
    const availableWidth = windowWidth - 32;
    const charWidth = 13;
    const paddingX = 44;
    const gap = 12;
    const moreButtonWidth = charWidth * 2 + paddingX + 18;
    let totalWidth = 0;
    let visibleCount = 0;
    filters.forEach((filter, index) => {
      if (visibleCount >= filters.length)
        return;
      const textLength = Array.from(filter.label).length;
      const baseWidth = Math.max(charWidth * textLength + paddingX, 96);
      const nextWidth = visibleCount === 0 ? baseWidth : totalWidth + gap + baseWidth;
      const reserveMore = index < filters.length - 1 ? (visibleCount === 0 ? 0 : gap) + moreButtonWidth : 0;
      if (nextWidth + reserveMore <= availableWidth) {
        totalWidth = visibleCount === 0 ? baseWidth : nextWidth;
        visibleCount += 1;
      }
    });
    const ensured = Math.min(filters.length, Math.max(visibleCount, 1));
    setMaxVisible(ensured);
  }, [filters]);
  taro.useEffect(() => {
    var _a, _b;
    computeMaxVisible();
    const handleResize = () => computeMaxVisible();
    (_b = (_a = taro.Taro).onWindowResize) == null ? void 0 : _b.call(_a, handleResize);
    return () => {
      var _a2, _b2;
      (_b2 = (_a2 = taro.Taro).offWindowResize) == null ? void 0 : _b2.call(_a2, handleResize);
    };
  }, [computeMaxVisible]);
  const { visibleFilters, showMore } = taro.useMemo(() => {
    if (filters.length <= maxVisible) {
      return { visibleFilters: filters, showMore: false };
    }
    const initial = filters.slice(0, maxVisible);
    const activeInInitial = initial.some((item) => item.id === activeId);
    if (activeInInitial || !activeId) {
      return { visibleFilters: initial, showMore: true };
    }
    const reordered = [
      filters.find((item) => item.id === activeId),
      ...filters.filter((item) => item.id !== activeId)
    ];
    return { visibleFilters: reordered.slice(0, maxVisible), showMore: true };
  }, [filters, activeId, maxVisible]);
  return /* @__PURE__ */ taro.jsx(taro.View, { className: "pb-6 pt-2", children: /* @__PURE__ */ taro.jsx(taro.ScrollView, { scrollX: true, enableFlex: true, className: "w-full", showScrollbar: false, children: /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex items-center gap-3 pl-4 pr-3", children: [
    visibleFilters.map((filter) => {
      const isActive = filter.id === activeId;
      return /* @__PURE__ */ taro.jsx(
        common.Button,
        {
          variant: "capsule",
          size: "sm",
          active: isActive,
          className: "min-w-24 px-5 text-xs font-semibold",
          style: {
            backgroundColor: isActive ? "#FFE5F0" : "#FFFFFF",
            color: isActive ? "#2C2C2C" : "#6B7280"
          },
          onClick: () => onSelect(filter.id),
          children: filter.label
        },
        filter.id
      );
    }),
    showMore ? /* @__PURE__ */ taro.jsx(
      common.Button,
      {
        variant: "capsule",
        size: "sm",
        className: "min-w-24 px-5 text-xs font-semibold",
        style: {
          backgroundColor: "#FFFFFF",
          color: "#6B7280"
        },
        onClick: onOpenDrawer,
        children: /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ taro.jsx(taro.Text, { children: "更多" }),
          /* @__PURE__ */ taro.jsx(taro.View, { className: "mt-0.5", children: common.renderMemberIcon("ChevronDown", { size: 16, color: "#5B5347" }) })
        ] })
      }
    ) : null
  ] }) }) });
}
function renderMediaBadge(type) {
  switch (type) {
    case "video":
      return /* @__PURE__ */ taro.jsx(
        taro.View,
        {
          className: "absolute inset-0 flex items-center justify-center rounded-3xl",
          style: { backgroundColor: "rgba(0,0,0,0.3)" },
          children: common.renderMemberIcon("PlayStart", { size: 20, color: "#FFFFFF" })
        }
      );
    case "audio":
      return /* @__PURE__ */ taro.jsx(taro.View, { className: "absolute bottom-2 right-2 rounded-full bg-black/60 px-2 py-1", children: /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-[10px] text-white", children: "音频" }) });
    default:
      return null;
  }
}
function MemberEntryListItem({ entry, onClick }) {
  var _a;
  return /* @__PURE__ */ taro.jsxs(
    taro.View,
    {
      className: "relative flex items-center gap-3 px-5 py-5",
      style: { backgroundColor: "#FFFFFF", borderRadius: "48px" },
      onClick,
      children: [
        /* @__PURE__ */ taro.jsxs(
          taro.View,
          {
            className: "relative h-16 w-16 shrink-0 rounded-3xl",
            style: { backgroundColor: "#F5F0E6" },
            children: [
              /* @__PURE__ */ taro.jsx(taro.Image, { src: entry.cover, mode: "aspectFill", className: "h-full w-full rounded-3xl", lazyLoad: true }),
              renderMediaBadge(entry.type)
            ]
          }
        ),
        /* @__PURE__ */ taro.jsxs(taro.View, { className: "min-w-0 flex-1 space-y-2", children: [
          /* @__PURE__ */ taro.jsx(taro.Text, { className: "block truncate text-base font-bold", style: { color: "#2C2C2C" }, children: entry.title }),
          /* @__PURE__ */ taro.jsx(taro.Text, { className: "block truncate text-sm leading-snug", style: { color: "#7D7D7D" }, children: entry.description }),
          /* @__PURE__ */ taro.jsx(taro.View, { className: "flex flex-wrap gap-2", children: entry.tags.map(
            (tag) => /* @__PURE__ */ taro.jsx(
              taro.View,
              {
                className: "rounded-full px-2.5 py-1",
                style: { backgroundColor: "#F4F1E8" },
                children: /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-xs font-semibold", style: { color: "#6B7280" }, children: tag })
              },
              tag
            )
          ) }),
          ((_a = entry.meta) == null ? void 0 : _a.length) ? /* @__PURE__ */ taro.jsx(taro.View, { className: "flex flex-wrap gap-3 text-[11px]", children: entry.meta.map(
            (item) => /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ taro.jsx(taro.Text, { style: { color: "#7D7D7D" }, children: item.label }),
              /* @__PURE__ */ taro.jsx(taro.Text, { className: "font-semibold", style: { color: "#2C2C2C" }, children: item.value })
            ] }, item.id)
          ) }) : null
        ] }),
        entry.locked ? /* @__PURE__ */ taro.jsxs(
          taro.View,
          {
            className: "absolute inset-0 flex flex-col items-center justify-center",
            style: {
              backgroundColor: "rgba(255,255,255,0.85)",
              backdropFilter: "blur(2px)",
              WebkitBackdropFilter: "blur(2px)",
              borderRadius: "48px"
            },
            children: [
              common.renderMemberIcon("CheckDisabled", { size: 26, color: "#2C2C2C" }),
              /* @__PURE__ */ taro.jsx(
                vendors.Button,
                {
                  type: "primary",
                  className: "mt-2 h-9 rounded-full border-0 px-6 text-xs font-semibold shadow-lg",
                  style: { backgroundColor: "#121212", color: "#FFFFFF" },
                  onClick: (event) => {
                    event.stopPropagation();
                    onClick == null ? void 0 : onClick();
                  },
                  children: "立即解锁"
                }
              )
            ]
          }
        ) : null
      ]
    }
  );
}
function MemberEntryList({
  entries,
  activeFilter,
  onSelect,
  onLockedClick
}) {
  const filtered = entries.filter((entry) => entry.categoryId === activeFilter);
  if (!filtered.length) {
    return /* @__PURE__ */ taro.jsx(taro.View, { className: "px-4 pb-16", children: /* @__PURE__ */ taro.jsx(taro.View, { className: "rounded-[32px] bg-white px-6 py-8 text-center text-sm text-[#7D7D7D] shadow-[0_12px_30px_rgba(34,34,34,0.08)]", children: "暂无内容，敬请期待。" }) });
  }
  return /* @__PURE__ */ taro.jsx(taro.View, { className: "flex flex-col gap-4 px-4 pb-16", children: filtered.map(
    (entry) => /* @__PURE__ */ taro.jsx(
      MemberEntryListItem,
      {
        entry,
        onClick: () => {
          if (entry.locked) {
            onLockedClick == null ? void 0 : onLockedClick(entry);
            return;
          }
          onSelect == null ? void 0 : onSelect(entry);
        }
      },
      entry.id
    )
  ) });
}
function MemberCategoryDrawer({
  visible,
  filters,
  activeId,
  onSelect,
  onClose
}) {
  return /* @__PURE__ */ taro.jsx(
    vendors.Popup,
    {
      visible,
      round: true,
      position: "bottom",
      lockScroll: true,
      onClose,
      style: { borderRadius: "48px 48px 0 0", background: "#FDF9F1" },
      children: /* @__PURE__ */ taro.jsxs(taro.View, { className: "px-4 pt-4 pb-10", children: [
        /* @__PURE__ */ taro.jsx(taro.View, { className: "flex justify-center pb-4", children: /* @__PURE__ */ taro.jsx(taro.View, { className: "h-1 w-10 rounded-full bg-[#D7D2C7]" }) }),
        /* @__PURE__ */ taro.jsx(taro.Text, { className: "block text-lg font-bold text-[#2C2C2C]", children: "全部分类" }),
        /* @__PURE__ */ taro.jsx(taro.View, { className: "mt-4 grid grid-cols-2 gap-3", children: filters.map((filter) => {
          const isActive = filter.id === activeId;
          return /* @__PURE__ */ taro.jsx(
            common.Button,
            {
              variant: "capsule",
              size: "md",
              block: true,
              tone: "lavender",
              activeTone: "sunset",
              active: isActive,
              onClick: () => {
                onSelect(filter.id);
                onClose();
              },
              className: "justify-center text-sm",
              children: filter.label
            },
            filter.id
          );
        }) }),
        /* @__PURE__ */ taro.jsx(taro.View, { className: "pt-8" })
      ] })
    }
  );
}
function MemberPage() {
  var _a;
  const bottomNavVisible = common.useBottomNavVisibility();
  const [activeTab, setActiveTab] = taro.useState("handbook");
  const [filtersState, setFiltersState] = taro.useState(common.memberDefaultFilters);
  const [drawerVisible, setDrawerVisible] = taro.useState(false);
  taro.taroExports.useDidShow(() => {
    taro.Taro.hideTabBar({ animation: false }).catch(() => {
    });
  });
  const currentTab = common.memberTabContentMap[activeTab];
  const activeFilter = (_a = filtersState[activeTab]) != null ? _a : common.memberDefaultFilters[activeTab];
  const activeEntries = taro.useMemo(() => currentTab.entries, [currentTab]);
  const handleEntryClick = (entry) => {
    taro.Taro.showToast({ title: `${entry.title} · 阅读体验待接入`, icon: "none" });
  };
  const handleLockedEntry = (entry) => {
    taro.Taro.showToast({ title: `${entry.title} · 升级会员解锁`, icon: "none" });
  };
  return /* @__PURE__ */ taro.jsxs(taro.View, { className: "relative min-h-screen bg-[#F8F5ED] text-[#2C2C2C]", children: [
    /* @__PURE__ */ taro.jsxs(taro.View, { className: "sticky top-0 z-20 bg-[#F8F5ED]/96 pb-2 pt-4 backdrop-blur-sm", children: [
      /* @__PURE__ */ taro.jsx(taro.View, { className: "flex items-center justify-center px-4 pb-1", children: /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-lg font-bold tracking-tight text-[#2C2C2C]", children: "会员专区" }) }),
      /* @__PURE__ */ taro.jsx(
        MemberTabs,
        {
          tabs: common.memberTabContents.map(({ key, label }) => ({ key, label })),
          value: activeTab,
          onChange: (key) => {
            setActiveTab(key);
            setFiltersState((prev) => {
              var _a2;
              return __spreadProps(__spreadValues({}, prev), {
                [key]: (_a2 = prev[key]) != null ? _a2 : common.memberDefaultFilters[key]
              });
            });
          }
        }
      )
    ] }),
    /* @__PURE__ */ taro.jsxs(taro.ScrollView, { scrollY: true, enableFlex: true, children: [
      /* @__PURE__ */ taro.jsx(taro.View, { className: "pb-2", children: /* @__PURE__ */ taro.jsx(MemberHeroBanner, { hero: common.memberZoneHero }) }),
      /* @__PURE__ */ taro.jsx(
        MemberHighlightCard,
        {
          highlight: currentTab.highlight,
          onClick: (item) => {
            taro.Taro.showToast({ title: `${item.title} · 阅读体验待接入`, icon: "none" });
          }
        }
      ),
      /* @__PURE__ */ taro.jsx(
        MemberFilterBar,
        {
          filters: currentTab.filters,
          activeId: activeFilter,
          onSelect: (id) => setFiltersState((prev) => __spreadProps(__spreadValues({}, prev), {
            [activeTab]: id
          })),
          onOpenDrawer: () => setDrawerVisible(true)
        }
      ),
      /* @__PURE__ */ taro.jsx(
        MemberEntryList,
        {
          entries: activeEntries,
          activeFilter,
          onSelect: handleEntryClick,
          onLockedClick: handleLockedEntry
        }
      ),
      /* @__PURE__ */ taro.jsx(taro.View, { className: "pb-32" })
    ] }),
    /* @__PURE__ */ taro.jsx(
      MemberCategoryDrawer,
      {
        visible: drawerVisible,
        filters: currentTab.filters,
        activeId: activeFilter,
        onSelect: (id) => setFiltersState((prev) => __spreadProps(__spreadValues({}, prev), {
          [activeTab]: id
        })),
        onClose: () => setDrawerVisible(false)
      }
    ),
    /* @__PURE__ */ taro.jsx(common.BottomNav, { active: "member", visible: bottomNavVisible })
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
Page(taro.createPageConfig(MemberPage, "pages/member/index", { root: { cn: [] } }, config || {}));
//# sourceMappingURL=index.js.map
