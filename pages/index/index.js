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
function HighlightCarousel(props) {
  const { highlights, weekDays, selectedIndex, onChange, trialInfo, swiperRef } = props;
  const internalRef = taro.useRef(null);
  const mergedRef = swiperRef != null ? swiperRef : internalRef;
  taro.useEffect(() => {
    var _a;
    if (typeof ((_a = mergedRef.current) == null ? void 0 : _a.to) === "function") {
      mergedRef.current.to(selectedIndex);
    }
  }, [selectedIndex, mergedRef]);
  if (!highlights.length) {
    return null;
  }
  return (
    // 外层容器：与日期选择器保持相同的左右 padding（px-4）
    /* @__PURE__ */ taro.jsx(taro.View, { className: "px-4 pt-2", children: /* @__PURE__ */ taro.jsx(
      vendors.Swiper,
      {
        ref: mergedRef,
        defaultValue: selectedIndex,
        onChange: (event) => {
          var _a, _b;
          const index = (_b = (_a = event == null ? void 0 : event.detail) == null ? void 0 : _a.current) != null ? _b : 0;
          if (typeof index === "number") {
            onChange(index);
          }
        },
        indicator: false,
        loop: true,
        className: "highlight-swiper aspect-4/3 w-full overflow-hidden rounded-2xl",
        children: highlights.map(
          (highlight, index) => {
            var _a, _b;
            return /* @__PURE__ */ taro.jsx(vendors.Swiper.Item, { children: /* @__PURE__ */ taro.jsxs(taro.View, { className: "relative h-full w-full overflow-hidden rounded-2xl", children: [
              /* @__PURE__ */ taro.jsx(
                taro.View,
                {
                  className: "absolute inset-0 bg-cover bg-center",
                  style: { backgroundImage: `url(${highlight.image})` }
                }
              ),
              /* @__PURE__ */ taro.jsx(taro.View, { className: "absolute inset-0 bg-linear-to-t from-black/65 via-black/25 to-transparent" }),
              /* @__PURE__ */ taro.jsxs(taro.View, { className: "relative z-10 flex h-full flex-col justify-end gap-3 p-5 text-white", children: [
                /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex items-center justify-between text-xs font-semibold tracking-[0.2em] text-white/70 uppercase", children: [
                  /* @__PURE__ */ taro.jsx(taro.Text, { children: (_b = (_a = weekDays[index]) == null ? void 0 : _a.weekdayLong) != null ? _b : "今日亮点" }),
                  trialInfo ? /* @__PURE__ */ taro.jsx(taro.View, { className: "rounded-full bg-white/20 px-3 py-1 text-[10px] font-medium text-white", children: trialInfo }) : null
                ] }),
                /* @__PURE__ */ taro.jsxs(taro.View, { className: "space-y-3", children: [
                  /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-xl leading-snug font-bold", children: highlight.title }),
                  /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-sm text-white/90", children: highlight.description })
                ] })
              ] })
            ] }) }, highlight.id);
          }
        )
      }
    ) })
  );
}
function HotTopicsSection({ topics }) {
  if (!topics.length) {
    return null;
  }
  return /* @__PURE__ */ taro.jsxs(taro.View, { className: "pb-5", children: [
    /* @__PURE__ */ taro.jsx(
      common.SectionHeader,
      {
        title: "热点信息差",
        actionText: "历史",
        onAction: () => {
          taro.Taro.showToast({ title: "历史记录开发中", icon: "none" });
        }
      }
    ),
    /* @__PURE__ */ taro.jsx(taro.View, { className: "px-4", children: /* @__PURE__ */ taro.jsx(
      taro.ScrollView,
      {
        className: "no-scrollbar flex",
        scrollX: true,
        enableFlex: true,
        showScrollbar: false,
        children: topics.map(
          (item, index) => /* @__PURE__ */ taro.jsxs(
            taro.View,
            {
              className: "w-[280px] shrink-0 overflow-hidden rounded-2xl bg-white shadow-md",
              style: { marginRight: index < topics.length - 1 ? "18px" : "0" },
              onClick: () => {
                taro.Taro.navigateTo({
                  url: `/pages/article/detail?id=${item.id}`
                }).catch(() => {
                });
              },
              children: [
                /* @__PURE__ */ taro.jsx(
                  taro.View,
                  {
                    className: "h-40 w-full bg-cover bg-center",
                    style: { backgroundImage: `url(${item.image})` }
                  }
                ),
                /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex flex-col gap-1.5 p-4", children: [
                  /* @__PURE__ */ taro.jsx(taro.Text, { className: "line-clamp-2 text-base leading-[1.4] font-bold text-[#1A1A1A]", children: item.title }),
                  /* @__PURE__ */ taro.jsx(taro.Text, { className: "line-clamp-1 text-[13px] leading-normal text-[#7A7A7A]", children: item.subtitle })
                ] })
              ]
            },
            item.id
          )
        )
      }
    ) })
  ] });
}
function MustReadSection({ articles, trialInfo }) {
  if (!articles.length) {
    return null;
  }
  return /* @__PURE__ */ taro.jsxs(taro.View, { className: "pb-5", children: [
    /* @__PURE__ */ taro.jsx(
      common.SectionHeader,
      {
        title: "本周 7 篇必读",
        actionText: "查看更多",
        onAction: () => {
          taro.Taro.showToast({ title: "完整列表开发中", icon: "none" });
        }
      }
    ),
    /* @__PURE__ */ taro.jsx(taro.View, { className: "px-4", children: /* @__PURE__ */ taro.jsx(
      taro.ScrollView,
      {
        className: "no-scrollbar flex",
        scrollX: true,
        enableFlex: true,
        showScrollbar: false,
        children: articles.map((item, index) => {
          const isLocked = Boolean(item.locked);
          return /* @__PURE__ */ taro.jsxs(
            taro.View,
            {
              className: "relative w-[260px] shrink-0 overflow-hidden rounded-2xl bg-white shadow-md",
              style: {
                marginRight: index < articles.length - 1 ? "18px" : "0"
              },
              onClick: () => {
                taro.Taro.navigateTo({
                  url: `/pages/article/detail?id=${item.id}`
                }).catch(() => {
                });
              },
              children: [
                /* @__PURE__ */ taro.jsx(
                  taro.View,
                  {
                    className: "h-[140px] w-full bg-cover bg-center",
                    style: { backgroundImage: `url(${item.image})` }
                  }
                ),
                /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex flex-col gap-2.5 p-4", children: [
                  /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex items-start justify-between gap-2", children: [
                    /* @__PURE__ */ taro.jsx(taro.Text, { className: "line-clamp-2 flex-1 text-[15px] leading-[1.4] font-bold text-[#1A1A1A]", children: item.title }),
                    isLocked ? /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex shrink-0 items-center gap-1 rounded-full bg-[#FF6B35] px-2 py-1", children: [
                      /* @__PURE__ */ taro.jsx(common.Icon, { icon: vendors.Crown, size: 12, color: "#FFFFFF", strokeWidth: 1.6 }),
                      /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-[11px] font-medium text-white", children: "会员" })
                    ] }) : null
                  ] }),
                  /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex items-center gap-2 text-xs text-[#999999]", children: [
                    /* @__PURE__ */ taro.jsx(taro.Text, { children: item.duration }),
                    " ",
                    /* @__PURE__ */ taro.jsx(taro.View, { className: "h-1 w-1 rounded-full bg-[#CCCCCC]" }),
                    /* @__PURE__ */ taro.jsx(taro.Text, { children: item.difficulty }),
                    " "
                  ] }),
                  trialInfo ? /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex items-center justify-between rounded-lg bg-[#FFF8F0] px-3 py-2.5 text-xs", children: [
                    /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-[#8B7355]", children: trialInfo }),
                    isLocked ? /* @__PURE__ */ taro.jsx(taro.Text, { className: "font-medium text-[#FF6B35]", children: "立即解锁" }) : null
                  ] }) : null
                ] })
              ]
            },
            item.id
          );
        })
      }
    ) })
  ] });
}
function WeekCalendar({ days, selectedIndex, onSelect, onOpenCalendar }) {
  const scrollViewId = taro.useMemo(() => "week-calendar-scroll", []);
  const contentId = taro.useMemo(() => "week-calendar-content", []);
  const initializedRef = taro.useRef(false);
  const [initialScrollLeft, setInitialScrollLeft] = taro.useState(void 0);
  const [scrollIntoViewId, setScrollIntoViewId] = taro.useState();
  taro.useEffect(() => {
    if (!days.length || initializedRef.current) {
      return;
    }
    taro.Taro.nextTick(() => {
      const query = taro.Taro.createSelectorQuery();
      query.select(`#${scrollViewId}`).boundingClientRect();
      query.select(`#${contentId}`).boundingClientRect();
      query.exec((res) => {
        const viewportRect = res == null ? void 0 : res[0];
        const contentRect = res == null ? void 0 : res[1];
        if (viewportRect && contentRect) {
          const distance = Math.max(contentRect.width - viewportRect.width, 0);
          if (distance > 0) {
            setInitialScrollLeft(distance);
            setTimeout(() => {
              initializedRef.current = true;
              setInitialScrollLeft(void 0);
              setScrollIntoViewId(`day-${selectedIndex}`);
            }, 160);
            return;
          }
        }
        initializedRef.current = true;
        setScrollIntoViewId(`day-${selectedIndex}`);
      });
    });
  }, [contentId, days.length, scrollViewId, selectedIndex]);
  taro.useEffect(() => {
    if (!days.length)
      return;
    if (!initializedRef.current)
      return;
    setScrollIntoViewId(`day-${selectedIndex}`);
  }, [days.length, selectedIndex]);
  const scrollProps = {};
  if (initialScrollLeft !== void 0) {
    scrollProps.scrollLeft = initialScrollLeft;
  }
  return (
    // 外层容器：设置 overflow-hidden 和左右 padding，使可见区域与轮播图对齐
    /* @__PURE__ */ taro.jsx(taro.View, { className: "overflow-hidden px-4", children: /* @__PURE__ */ taro.jsx(taro.View, { className: "pt-1 pb-2", children: /* @__PURE__ */ taro.jsx(
      taro.ScrollView,
      __spreadProps(__spreadValues({
        id: scrollViewId,
        scrollX: true,
        enableFlex: true,
        scrollWithAnimation: true,
        scrollIntoView: scrollIntoViewId,
        className: "no-scrollbar",
        showScrollbar: false
      }, scrollProps), {
        children: /* @__PURE__ */ taro.jsxs(
          taro.View,
          {
            id: contentId,
            className: "flex items-stretch gap-2",
            style: { minWidth: "fit-content" },
            children: [
              /* @__PURE__ */ taro.jsx(
                taro.View,
                {
                  className: "week-calendar__item week-calendar__item--more",
                  hoverClass: "week-calendar__item--hover",
                  onClick: onOpenCalendar,
                  children: /* @__PURE__ */ taro.jsxs(taro.View, { className: "week-calendar__inner", children: [
                    /* @__PURE__ */ taro.jsx(taro.Text, { className: "week-calendar__label", children: "更多" }),
                    /* @__PURE__ */ taro.jsx(taro.Text, { className: "week-calendar__day", children: "⋯" })
                  ] })
                }
              ),
              days.map((day, index) => {
                const classes = ["week-calendar__item"];
                if (day.isToday)
                  classes.push("week-calendar__item--today");
                if (index === selectedIndex)
                  classes.push("week-calendar__item--active");
                return /* @__PURE__ */ taro.jsx(
                  taro.View,
                  {
                    id: `day-${index}`,
                    className: classes.join(" "),
                    hoverClass: "week-calendar__item--hover",
                    onClick: () => onSelect(index),
                    children: /* @__PURE__ */ taro.jsxs(taro.View, { className: "week-calendar__inner", children: [
                      /* @__PURE__ */ taro.jsx(taro.Text, { className: "week-calendar__label", children: day.isToday ? "今天" : day.label }),
                      /* @__PURE__ */ taro.jsx(taro.Text, { className: "week-calendar__day", children: day.dayNumber })
                    ] })
                  },
                  day.key
                );
              })
            ]
          }
        )
      })
    ) }) })
  );
}
function WeeklySummaryCard({ title, description, image }) {
  return /* @__PURE__ */ taro.jsxs(taro.View, { className: "pb-6", children: [
    /* @__PURE__ */ taro.jsx(common.SectionHeader, { title: "周度总结" }),
    /* @__PURE__ */ taro.jsxs(taro.View, { className: "mx-4 rounded-2xl bg-white p-5 shadow-md", children: [
      /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex items-start justify-between gap-4", children: [
        /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex-1", children: [
          /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-[17px] leading-[1.4] font-bold text-[#1A1A1A]", children: title }),
          /* @__PURE__ */ taro.jsx(taro.Text, { className: "mt-1.5 text-[13px] leading-normal text-[#7A7A7A]", children: description })
        ] }),
        /* @__PURE__ */ taro.jsx(
          taro.View,
          {
            className: "h-[72px] w-[72px] shrink-0 rounded-2xl bg-cover bg-center",
            style: { backgroundImage: `url(${image})` }
          }
        )
      ] }),
      /* @__PURE__ */ taro.jsx(taro.View, { className: "mt-5", children: /* @__PURE__ */ taro.jsx(
        vendors.ConfigProvider,
        {
          theme: {
            nutuiButtonBorderRadius: "12px",
            nutuiButtonDefaultBorderColor: "#FF6B35",
            nutuiButtonDefaultColor: "#FF6B35"
          },
          children: /* @__PURE__ */ taro.jsxs(vendors.Space, { style: { width: "100%" }, children: [
            /* @__PURE__ */ taro.jsx(
              vendors.Button,
              {
                fill: "outline",
                size: "normal",
                icon: /* @__PURE__ */ taro.jsx(common.Icon, { icon: vendors.Download, size: 18, color: "#FF6B35", strokeWidth: 1.6 }),
                style: { flex: 1 },
                onClick: () => {
                  taro.Taro.showToast({ title: "下载功能开发中", icon: "none" });
                },
                children: "下载"
              }
            ),
            /* @__PURE__ */ taro.jsx(
              vendors.Button,
              {
                fill: "outline",
                size: "normal",
                icon: /* @__PURE__ */ taro.jsx(common.Icon, { icon: vendors.Share2, size: 18, color: "#FF6B35", strokeWidth: 1.6 }),
                style: { flex: 1 },
                onClick: () => {
                  taro.Taro.showToast({ title: "分享功能开发中", icon: "none" });
                },
                children: "分享"
              }
            )
          ] })
        }
      ) })
    ] })
  ] });
}
const WEEKDAY_SHORT = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
const WEEKDAY_LONG = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
const TRIAL_MAX = 3;
function getWeekDays(referenceDate) {
  const current = new Date(referenceDate);
  const dayOfWeek = current.getDay();
  const diffToMonday = (dayOfWeek + 6) % 7;
  const monday = new Date(current);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(current.getDate() - diffToMonday);
  return Array.from({ length: 7 }).map((_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    const isToday = isSameDate(date, referenceDate);
    const weekdayIndex = date.getDay();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return {
      key: date.toISOString().split("T")[0],
      // YYYY-MM-DD格式，用作React key
      dayNumber: day,
      // 日期数字（1-31）
      weekdayShort: WEEKDAY_SHORT[weekdayIndex],
      // 短标签：周一、周二...
      weekdayLong: WEEKDAY_LONG[weekdayIndex],
      // 长标签：星期一、星期二...
      headerLabel: `${month}月${day}日 ${WEEKDAY_LONG[weekdayIndex]}`,
      // 头部显示格式
      label: isToday ? "今天" : WEEKDAY_SHORT[weekdayIndex],
      // 日历卡片显示文本
      isToday
      // 是否是今天
    };
  });
}
function isSameDate(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}
function IndexPage() {
  var _a;
  const bottomNavVisible = common.useBottomNavVisibility();
  const [referenceDate] = taro.useState(() => /* @__PURE__ */ new Date());
  const weekDays = taro.useMemo(() => getWeekDays(referenceDate), [referenceDate]);
  const defaultSelectedIndex = weekDays.findIndex((day) => day.isToday);
  const [selectedIndex, setSelectedIndex] = taro.useState(
    defaultSelectedIndex >= 0 ? defaultSelectedIndex : 0
  );
  const swiperRef = taro.useRef(null);
  const selectedDay = (_a = weekDays[selectedIndex]) != null ? _a : weekDays[0];
  const trialRemaining = TRIAL_MAX;
  const trialInfo = `试看剩余 ${trialRemaining}/${TRIAL_MAX}`;
  taro.taroExports.useDidShow(() => {
    taro.Taro.setNavigationBarTitle({ title: "" });
    taro.Taro.hideTabBar({ animation: false }).catch(() => {
    });
  });
  return /* @__PURE__ */ taro.jsxs(taro.View, { className: "min-h-screen bg-[#F7F4ED] pb-[200rpx] text-[#2C2C2C]", children: [
    /* @__PURE__ */ taro.jsxs(taro.View, { className: "sticky top-0 z-10 bg-[#F7F4ED]/95 backdrop-blur", children: [
      /* @__PURE__ */ taro.jsx(taro.View, { className: "safe-area-top" }),
      /* @__PURE__ */ taro.jsx(taro.View, { className: "px-4 pt-12 pb-0", children: /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-lg font-bold text-[#1A1A1A]", children: selectedDay.headerLabel }) })
    ] }),
    /* @__PURE__ */ taro.jsx(taro.View, { className: "px-2 py-2", children: /* @__PURE__ */ taro.jsx(
      vendors.ConfigProvider,
      {
        theme: {
          nutuiSearchbarBackground: "#F7F4ED",
          // 外部背景色（米色）
          nutuiSearchbarContentBackground: "#FFFFFF",
          // 输入框背景色（白色）
          nutuiSearchbarContentBorderRadius: "14px"
          // 圆角半径
        },
        children: /* @__PURE__ */ taro.jsx(
          vendors.SearchBar,
          {
            placeholder: "搜索AI工具、副业思路",
            onSearch: (value) => {
              if (!value.trim())
                return;
              taro.Taro.showToast({ title: `搜索：${value}`, icon: "none" });
            },
            shape: "round"
          }
        )
      }
    ) }),
    /* @__PURE__ */ taro.jsx(
      WeekCalendar,
      {
        days: weekDays,
        selectedIndex,
        onSelect: (index) => {
          setSelectedIndex(index);
        },
        onOpenCalendar: () => {
          taro.Taro.showToast({ title: "月历查看开发中", icon: "none" });
        }
      }
    ),
    /* @__PURE__ */ taro.jsx(
      HighlightCarousel,
      {
        highlights: common.highlightTemplates,
        weekDays,
        selectedIndex,
        swiperRef,
        onChange: (index) => {
          if (index !== selectedIndex) {
            setSelectedIndex(index);
          }
        }
      }
    ),
    /* @__PURE__ */ taro.jsx(HotTopicsSection, { topics: common.hotTopics }),
    /* @__PURE__ */ taro.jsx(MustReadSection, { articles: common.mustRead, trialInfo }),
    /* @__PURE__ */ taro.jsx(
      WeeklySummaryCard,
      {
        title: "本周 AI 趋势思维导图",
        description: "一图掌握 AI 副业与工具迭代重点",
        image: "https://picsum.photos/200/200?random=30"
      }
    ),
    /* @__PURE__ */ taro.jsx(common.BottomNav, { active: "index", visible: bottomNavVisible })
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
Page(taro.createPageConfig(IndexPage, "pages/index/index", { root: { cn: [] } }, config || {}));
//# sourceMappingURL=index.js.map
