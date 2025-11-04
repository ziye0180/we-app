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
var __objRest = (source, exclude) => {
  var target = {};
  for (var prop in source)
    if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
      target[prop] = source[prop];
  if (source != null && __getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(source)) {
      if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
        target[prop] = source[prop];
    }
  return target;
};
const taro = require("./taro.js");
const vendors = require("./vendors.js");
const BASE64_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function btoaPolyfill(input) {
  const string = String(input);
  let result = "";
  let i = 0;
  const rest = string.length % 3;
  for (; i < string.length; ) {
    const a = string.charCodeAt(i++);
    const b = string.charCodeAt(i++);
    const c = string.charCodeAt(i++);
    if (a > 255 || b > 255 || c > 255) {
      throw new TypeError(
        "Failed to execute 'btoa' on 'Window': The string to be encoded contains characters outside of the Latin1 range."
      );
    }
    const bitmap = a << 16 | b << 8 | c;
    result += BASE64_CHARS.charAt(bitmap >> 18 & 63) + BASE64_CHARS.charAt(bitmap >> 12 & 63) + BASE64_CHARS.charAt(bitmap >> 6 & 63) + BASE64_CHARS.charAt(bitmap & 63);
  }
  return rest ? result.slice(0, rest - 3) + "===".substring(rest) : result;
}
function svgNodeToDataUrl(iconNode, options) {
  const { width = 24, height = 24, color = "currentColor", strokeWidth = 1 } = options;
  const svgString = iconNode.map(([tag, attrs]) => {
    const attrsString = Object.entries(attrs).map(([key, value]) => `${key}="${value}"`).join(" ");
    return `<${tag} ${attrsString}/>`;
  }).join("");
  const fullSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${svgString}</svg>`;
  return `data:image/svg+xml;base64,${btoaPolyfill(fullSvg)}`;
}
const Icon = taro.react_production_min.memo(
  ({ icon, size = 24, color = "currentColor", strokeWidth = 1 }) => {
    const dimension = `${size}px`;
    return /* @__PURE__ */ taro.jsx(
      taro.Image,
      {
        style: { width: dimension, height: dimension },
        src: svgNodeToDataUrl(icon, {
          width: size,
          height: size,
          color,
          strokeWidth
        })
      }
    );
  }
);
Icon.displayName = "Icon";
const NAV_ITEMS = [
  {
    key: "index",
    title: "首页",
    url: "/pages/index/index"
  },
  {
    key: "member",
    title: "会员专区",
    url: "/pages/member/index"
  },
  {
    key: "profile",
    title: "我的",
    url: "/pages/profile/index"
  }
];
const ACTIVE_ICON_COLOR = "#FF6B35";
const INACTIVE_ICON_COLOR = "#000000";
const ACTIVE_ICON_BACKGROUND = "rgba(255, 107, 53, 0.16)";
const INACTIVE_ICON_BACKGROUND = "transparent";
const ICON_WRAPPER_SIZE = taro.taroExports.pxTransform(60);
const ICON_SIZE = 22;
const NAV_ICON_MAP = {
  index: vendors.House,
  member: vendors.Crown,
  profile: vendors.UserRound
};
const getIconColor = (active) => active ? ACTIVE_ICON_COLOR : INACTIVE_ICON_COLOR;
const getIconWrapperStyle = (active) => ({
  width: ICON_WRAPPER_SIZE,
  height: ICON_WRAPPER_SIZE,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: ICON_WRAPPER_SIZE,
  backgroundColor: active ? ACTIVE_ICON_BACKGROUND : INACTIVE_ICON_BACKGROUND,
  transition: "background-color 0.24s ease, transform 0.24s ease",
  transform: active ? "scale(1.02)" : "scale(1)"
});
const panelStyle = {
  width: "72%",
  maxWidth: taro.taroExports.pxTransform(520),
  borderRadius: taro.taroExports.pxTransform(44),
  border: "1px solid rgba(255, 255, 255, 0.75)",
  backgroundColor: "rgba(98, 98, 114, 0.18)",
  boxShadow: `0 ${taro.taroExports.pxTransform(12)} ${taro.taroExports.pxTransform(32)} rgba(25, 25, 32, 0.12)`,
  padding: `${taro.taroExports.pxTransform(6)} ${taro.taroExports.pxTransform(18)}`,
  backdropFilter: "blur(22px)",
  WebkitBackdropFilter: "blur(22px)"
};
const tabbarStyle = {
  background: "transparent",
  width: "100%",
  "--nutui-tabbar-border-top": "0",
  "--nutui-tabbar-border-bottom": "0",
  "--nutui-tabbar-box-shadow": "none",
  "--nutui-tabbar-height": "auto",
  "--nutui-tabbar-text-margin-top": taro.taroExports.pxTransform(2)
};
function BottomNavComponent({ active, visible = true }) {
  const activeIndex = taro.useMemo(() => {
    const index = NAV_ITEMS.findIndex((item) => item.key === active);
    return index >= 0 ? index : 0;
  }, [active]);
  const handleSwitch = (value) => {
    const index = Number(value);
    const target = NAV_ITEMS[index];
    if (!target || target.key === active) {
      return;
    }
    taro.Taro.switchTab({ url: target.url }).catch(() => {
    });
  };
  return /* @__PURE__ */ taro.jsx(taro.View, { className: "bottom-nav__container", children: /* @__PURE__ */ taro.jsx(
    taro.View,
    {
      className: `bottom-nav__panel${visible ? "" : " bottom-nav__panel--hidden"}`,
      style: panelStyle,
      children: /* @__PURE__ */ taro.jsx(
        vendors.Tabbar,
        {
          value: activeIndex,
          fixed: false,
          onSwitch: handleSwitch,
          activeColor: ACTIVE_ICON_COLOR,
          inactiveColor: INACTIVE_ICON_COLOR,
          className: "bottom-nav__tabbar",
          style: tabbarStyle,
          children: NAV_ITEMS.map(
            (item) => /* @__PURE__ */ taro.jsx(
              vendors.Tabbar.Item,
              {
                title: item.title,
                icon: (isActive) => /* @__PURE__ */ taro.jsx(taro.View, { style: getIconWrapperStyle(isActive), children: /* @__PURE__ */ taro.jsx(
                  Icon,
                  {
                    icon: NAV_ICON_MAP[item.key],
                    size: ICON_SIZE,
                    color: getIconColor(isActive),
                    strokeWidth: isActive ? 2 : 1.6
                  }
                ) })
              },
              item.key
            )
          )
        }
      )
    }
  ) });
}
const BottomNav = taro.memo(BottomNavComponent);
const DEFAULT_OPTIONS = {
  hideThreshold: 24,
  showThreshold: 16,
  minScrollTop: 32,
  throttleMs: 80
};
function useBottomNavVisibility(options = {}) {
  const {
    hideThreshold,
    showThreshold,
    minScrollTop,
    throttleMs
  } = __spreadValues(__spreadValues({}, DEFAULT_OPTIONS), options);
  const [visible, setVisible] = taro.useState(true);
  const lastScrollTopRef = taro.useRef(0);
  const timerRef = taro.useRef(null);
  taro.useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);
  taro.taroExports.usePageScroll(({
    scrollTop
  }) => {
    if (timerRef.current) {
      return;
    }
    timerRef.current = setTimeout(() => {
      const previous = lastScrollTopRef.current;
      const delta = scrollTop - previous;
      if (scrollTop <= minScrollTop) {
        if (!visible) {
          setVisible(true);
        }
      } else if (delta > hideThreshold && visible) {
        setVisible(false);
      } else if (delta < -showThreshold && !visible) {
        setVisible(true);
      }
      lastScrollTopRef.current = scrollTop;
      timerRef.current = null;
    }, throttleMs);
  });
  return visible;
}
const memberZoneHero = {
  title: "周知推荐语",
  description: "一句有力的话语，为内容定下本周内容的主线基调。",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDTC5sOaKiJA8exctQtM-2TkWDMCHwbhj2Jz7jczJZtiRHgSpLP-_OkTLjUJx3yuy-wMrKt2NquhGrBjLb4DwB5c8fr464EM3yUNEtHqpygN7j-tPxKzkEW72JwFeo8EebSmlBozeBQ434GbdH9Rt07sYKJiT65P9e-V4oLuY85W65vofokNJLl-VcpN1BamF-qWyHxMvhh7a162N9QzpDFMJrZgYuxEocT5wy5g7J_9N1RaEKXjNto_zrvhJ43otvxxDbo6J8-Fl4",
  badge: "本周主理人 · 周知"
};
const memberTabContents = [{
  key: "handbook",
  label: "AI实操手册",
  summary: "循序渐进掌握工具，从零开始搭建你的 AI 工作流。",
  highlight: {
    id: "handbook-highlight",
    title: "推荐合集：30天AI入门计划",
    description: "更新于11月02日 · 完整阅读需 2 小时 10 分",
    badge: "实战路线",
    image: "https://picsum.photos/800/500?random=101",
    meta: [{
      id: "difficulty",
      label: "难度",
      value: "进阶"
    }, {
      id: "chapter",
      label: "章节",
      value: "12"
    }]
  },
  filters: [{
    id: "ai-foundation",
    label: "30天AI入门计划"
  }, {
    id: "prompt",
    label: "提示词库"
  }, {
    id: "agent",
    label: "AI智能体搭建指南"
  }, {
    id: "coding",
    label: "AI编程零基础教程"
  }, {
    id: "painting",
    label: "30天AI绘画入门"
  }, {
    id: "video",
    label: "30天AI视频入门"
  }],
  entries: [{
    id: "ai-foundation-day1",
    title: "Day 1 · 建立你的个人AI栈",
    description: "从基础工具到效率插件，帮你搭好第一套组合拳。",
    cover: "https://picsum.photos/320/320?random=201",
    tags: ["#基础搭建", "#快速启动"],
    categoryId: "ai-foundation",
    type: "article",
    meta: [{
      id: "time",
      label: "阅读",
      value: "15 分钟"
    }, {
      id: "update",
      label: "更新",
      value: "11/02"
    }]
  }, {
    id: "prompt-starter",
    title: "高质量提示词的 5 个结构公式",
    description: "避免“你说得对”式回答，掌握系统性提示词写法。",
    cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuDmdkRHXKzz-ujmTTgYjh4pKJmQj1u0zWcN_g-iiyXlD6u80Kt6opctDZjQKXNYuGv04dZ5xU1CRmSihFgJENvu3WWHdNSEYFvA1C9Yvh8ATR-CQXQK-ijrbdxITN5S_6Edxeb6kPH",
    tags: ["#提示工程", "#结构化思维"],
    categoryId: "prompt",
    type: "article",
    meta: [{
      id: "template",
      label: "模板",
      value: "可下载"
    }]
  }, {
    id: "agent-outline",
    title: "实战：搭建一个 Notion 自动整理 Agent",
    description: "用 LangChain + GPT 构建自动整理会议纪要的 Agent。",
    cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuBpJkmN8Jq4Y48K0-8ED4ZXVW8tIY1GoTeGnBSrewsl6aU8K8fUzIv0Bxk3hETvK5G38n5-l85zDeuSgl1o6ieTKltC8yYbbUUjDnBc9Rkt9gbSjyShzKL1UWTy5cHyTFtGt8da9uJF",
    tags: ["#智能体", "#自动化"],
    categoryId: "agent",
    type: "video",
    meta: [{
      id: "duration",
      label: "时长",
      value: "21:35"
    }],
    locked: true
  }, {
    id: "python-zero",
    title: "零基础也能搞懂的 Python AI 项目",
    description: "用可视化方式讲透 AI 编程中的核心 4 个概念。",
    cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNlHu39DknvEji_ULWa5yBmK_JfQTk0s_fziOPceh7yWG4VblJX6XRR7eSMQV6ta6rOkT3sJJZoFAxi5L8ZjW24dRvG8oi2FD42XUwpBm4GOFy6P5Qe3iErOYhG1_PY0Hd45tK-l_p",
    tags: ["#编程入门", "#可视化"],
    categoryId: "coding",
    type: "article",
    meta: [{
      id: "level",
      label: "难度",
      value: "基础"
    }]
  }, {
    id: "ai-draw-sprint",
    title: "用 7 天建立你的 AI 绘画风格库",
    description: "从提示词、构图到风格复刻，搭好作品集系统。",
    cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuB7IQ9GDJjSpsgoYz6wu0fYXtX5FhYN7rLTm7mR1nHLuY8bChuX2p9VzIv3QgM2s3RRAhCof60yiyax3ViQ1xpEOf6wQ126M4by9Tl24lX-PqxIFCfqsHF6Qjeh3KTAMjFnp51e-4A",
    tags: ["#AI绘画", "#风格管理"],
    categoryId: "painting",
    type: "video",
    meta: [{
      id: "duration",
      label: "时长",
      value: "32:18"
    }],
    locked: true
  }, {
    id: "ai-video-lab",
    title: "短视频秒变脚本：AI 视频自动生成实验室",
    description: "结合剪映 + ElevenLabs，让视频制作更快更稳。",
    cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcRLQNyv6B3kff9LBek2XAJP_jOOoqgmycT4RTPJpCj6E0pRV0BDh_alFnUhfgoTqev0y94YxSTcIs0ihJ2DeZBs6gESzms5wB3Ka4_sCHl5m8VsNTk4fVQNgi5xI6UuLQLD8Qzgzo",
    tags: ["#视频制作", "#自动化"],
    categoryId: "video",
    type: "video",
    meta: [{
      id: "duration",
      label: "时长",
      value: "26:02"
    }]
  }]
}, {
  key: "cognition",
  label: "认知提升",
  summary: "精选书单、模型与访谈，帮你升级决策与思维能力。",
  highlight: {
    id: "cognition-highlight",
    title: "推荐合集：周知本月必读",
    description: "更新于11月01日 · 阅读时长 2 小时 35 分钟",
    badge: "编辑精选",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDSlJyi6oGZ8wyn5SOZjlLdX4TbioWLZ3cgxkYyddpgZEKDp2kLMFXZopSddQXsJ4c4UAVhrEIbw8_p7SYn1Sqi5lIZU7Z0rdvDp-hIg_UlQqbStdm8dWf9G9x3gky3QAsf2jCr-Fi",
    meta: [{
      id: "topic",
      label: "主题",
      value: "认知飞轮"
    }, {
      id: "update",
      label: "更新",
      value: "每周五"
    }]
  },
  filters: [{
    id: "book-list",
    label: "周知的必读书单"
  }, {
    id: "video-list",
    label: "周知的精选视频"
  }, {
    id: "deep-article",
    label: "深度好文"
  }, {
    id: "mindset",
    label: "周知的认知模型"
  }, {
    id: "interview",
    label: "高手访谈"
  }],
  entries: [{
    id: "book-playbook",
    title: "认知飞轮：提升你判断力的 12 本书",
    description: "围绕决策、系统思维、第二曲线精选的核心书单。",
    cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuAfamLyOjQuxC4SGU8YaVCcclcXm7M8MdfxfCmMYtsNHAWU12ox_beTfWNb4z3cq7JWyIWchxg5Mh7gOSeT2Yc6eYjEdyO8vp3-JG8BGiPe0wWxhe4fnTGCPMvZTDKBlitpnHKxBXWryvJCQro53KF9Yoob7H7VJ4UupJotWRPCwyxhxtcbY6mOYDhLWgMF3aBEi_vB0D_jjZubMwvw6G6_aDJB6LfAXVu_rTg9zPcduWTMdjDtpTE51sRG7GRagy0V1b3eQEk6A8U",
    tags: ["#认知框架", "#决策"],
    categoryId: "book-list",
    type: "article",
    meta: [{
      id: "read",
      label: "阅读",
      value: "28 分钟"
    }]
  }, {
    id: "video-insight",
    title: "可视化模型：用 15 分钟理解反脆弱",
    description: "通过动态拆解，把反脆弱思想落到可执行策略上。",
    cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuDxrsMLIW_LSfqFSxV5nPNxm-7LcXBhu7s9XJsXbpu6_3NjYBb-X-imBtKqDtYsVwffDN1EXTNyse5GkP_zwnjCKWmz9kJiGzwqqKz4kPATKfSUnfY_gyMi8bQNSwYZJvF8B7V82vjyUR0VeTVpkh_xnIrwwhea_KgoK36NOem3Z6LjkB8asaaS1Hf67WNI7jxxf_yH6Lb5vf2BT2HFn_rAY8zFmYjneYgVKg5mnJq967uFUbbdIDcsZetp-Dd4H4QPO4GJutQ-c6g",
    tags: ["#思维模型", "#案例分析"],
    categoryId: "video-list",
    type: "video",
    meta: [{
      id: "duration",
      label: "时长",
      value: "15:24"
    }]
  }, {
    id: "deep-thinking",
    title: "复杂时代的判断力：如何识别伪命题",
    description: "拆解常见的认知陷阱，给出决策的三步校验法。",
    cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuBPLhbF-9FfNtk3tf6c14iSoX-T-Wc4CWyTFJDLypbpOmjlxqs8aBRnzHO5nog9BgTym127vN_a0_x2sc29JAjhs-Xv-5pjY_USxzbR6HFjJ1UyFs4D8sj2kEwAYKsMO9q7dTTxzAcCzJsVNqWghhnMGTw6AeBUbjNOrF0vygcMDX-GN4viEivC_rZIpqjeCJ9g3sz8Bkou8pvcvSBN81yse-Ts9CAJYD9-0C8pOgcbL1RcjpTJgzjrBntQolRjfXjFAVsk_VQ8vpE",
    tags: ["#深度思考", "#认知升级"],
    categoryId: "deep-article",
    type: "article",
    meta: [{
      id: "audio",
      label: "音频",
      value: "已附带"
    }]
  }, {
    id: "mindset-framework",
    title: "周知的高杠杆认知模型：升级你的输入体系",
    description: "按照“输入→沉淀→输出”三个层级做能力复利。",
    cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuADwA6kXCOp--_K5VVBFtveTpKuDGiEgkUp-qET-Cl42xEY5mu0Q2L3-HwJvqXAb9CGwLA90S-ERe-ZLmJx0pDmx7TvAohWtM44pr9n7izHJ8weOjff6kwvy-uhYQZrdB2QtFF8qyjJAEXtAcblJJ9fm6leEpF0bVgThiNJWopYaMrWOyGNbNzXVKHdDEOYWWBkXnwQjLCNGgxImuqGwoC5CJtrWVGfsvO2LOcPruDZZZGPbCPDmI6UywdmuNGMRAARLztj-xw1KBc",
    tags: ["#学习方法"],
    categoryId: "mindset",
    type: "article",
    locked: true,
    meta: [{
      id: "download",
      label: "配套",
      value: "思维导图"
    }]
  }, {
    id: "expert-interview",
    title: "高手访谈：谈如何把新知识转为行动",
    description: "对话行为科学专家，拆解“知道却做不到”的根源。",
    cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuCgNcPt-cNgF-Rsv3cxAPs9kD6Vm-MudCHorWbfGREu9BV87O52u8FzgZPUGQMhvjxDijAI-1u-RBIOPv0D5_0IRRE1SjlUYdrYsuihCreSntXrOmKKP4XR6dVRzyxYBKp1dtzHoqTpyk9eOtFa7LwGzgzHWgg76J2PpSUUc6Z4CpTHoyFqun4B5ybfgKIngjYxXPXplJaTcf0gpcvpDL5kTruQ9CGsLpWnYeiFKCD188olB0SsgrTHzEkhtU588v5V-4-J-wiNRpE",
    tags: ["#技能提升", "#实践"],
    categoryId: "interview",
    type: "audio",
    meta: [{
      id: "duration",
      label: "音频",
      value: "28:45"
    }]
  }]
}, {
  key: "sideHustle",
  label: "副业变现",
  summary: "围绕流量、账号和产品，提供可落地的利润模型与案例。",
  highlight: {
    id: "side-hustle-highlight",
    title: "推荐合集：用 4 周搭建副业收益闭环",
    description: "更新于10月30日 · 预计收益 3,000+ 元/月",
    badge: "增长案例",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCf9G2z6svkAhPKTQ4WMAAKQnGUcnjm2u5pgdPgW8StJ5yqrx_5X6C7FM4C33W_jmyaUVfRXDcnNzenCxR7tV3pgrGmX_QdFhoNTnf4Rz8u69La-wA7sCC5SJg-uqVokB41MfkpFMI",
    meta: [{
      id: "duration",
      label: "投入",
      value: "每周 6 小时"
    }, {
      id: "tool",
      label: "工具",
      value: "AI 工具包"
    }]
  },
  filters: [{
    id: "mp-traffic",
    label: "公众号流量主"
  }, {
    id: "xiaohongshu",
    label: "小红书虚拟资料"
  }, {
    id: "video-monetize",
    label: "视频变现"
  }, {
    id: "ai-novel",
    label: "AI小说变现"
  }],
  entries: [{
    id: "mp-matrix",
    title: "从 0 到 1 打造公众号矩阵的 8 个节点",
    description: "拆解选题、排版、涨粉、变现的完整 SOP。",
    cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuDp7tdV9T24gLRdg6DQKaBdPzzIPZ9I29ICqXydChn5SEGKnWRQjA3F-1uDY40-suKJiGSS7vNi6XHewGnA7McsxN9rK8w2xIGeL2SGUNk7iXofZjQFm8SjzO1muw2WAM126m6Slg0",
    tags: ["#流量主", "#内容矩阵"],
    categoryId: "mp-traffic",
    type: "article",
    meta: [{
      id: "income",
      label: "预计收益",
      value: "¥2,000+/月"
    }]
  }, {
    id: "xiaohongshu-pack",
    title: "虚拟资料店铺：10 天搞定选品与交付",
    description: "如何用 AI 批量生成卖点素材 + 自动客服脚本。",
    cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuC3D46Fj2Oq6FX8NO4uEuZs58w3aJHsoTGWzZ5xCaXipDqTazlqzYsrQSmOXsL3X3m6msqm-Qh0RQno0y0g4ScfMGuCYE7wRhDffZyKn1zDNFPGXLrT5SpRwV0zBGHTHcBq3gRtm6k1",
    tags: ["#小红书", "#虚拟产品"],
    categoryId: "xiaohongshu",
    type: "video",
    meta: [{
      id: "duration",
      label: "时长",
      value: "19:40"
    }]
  }, {
    id: "video-monetize",
    title: "AI 生成视频 + Dou+：跑通冷启动的投放闭环",
    description: "选题、脚本、投放、复盘四步走，附真实投放数据。",
    cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuCi0E6u7iZDhUTViLT0NcTqj5CqPrmxVbuLoM1ZbspYkIrKgST4u9Mhnu1BW2klariQy_B9-8yqWy-n1Felpv8TN7vnvKbzB3zUO48bt9u0xRlNEDmcNVZv24hhq1Ehq0PfpHqCCH6G",
    tags: ["#短视频", "#投放"],
    categoryId: "video-monetize",
    type: "article",
    meta: [{
      id: "budget",
      label: "预算",
      value: "¥1,000 起"
    }],
    locked: true
  }, {
    id: "ai-novel",
    title: "用 AI 小说流水线打造连载账号",
    description: "整合 GPT + Midjourney + 音频，产出可持续更新的作品。",
    cover: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0l8X5rtr5SbbVgPxhggcCo0JTQ9YlLa2LV0yyYfSlv6ybzQGAqAElWlC2J3XKkgem--a8vfcFD7PXtUkNtYtJgprX8dEF8J5wAuditMd_aujZ7_PdEw3yR9-0Enyh2_rKENfCY8Zq",
    tags: ["#AI写作", "#IP打造"],
    categoryId: "ai-novel",
    type: "article",
    meta: [{
      id: "update",
      label: "更新",
      value: "每周三"
    }]
  }]
}];
const memberTabContentMap = memberTabContents.reduce((acc, item) => {
  acc[item.key] = item;
  return acc;
}, {});
const memberDefaultFilters = memberTabContents.reduce((acc, item) => {
  var _a, _b;
  acc[item.key] = (_b = (_a = item.filters[0]) == null ? void 0 : _a.id) != null ? _b : "";
  return acc;
}, {});
const DEFAULT_SIZE = 20;
const DEFAULT_COLOR = "#2C2C2C";
const DEFAULT_STROKE = 1.6;
const createRenderer = (icon, defaults = {}) => {
  const {
    size: defaultSize = DEFAULT_SIZE,
    color: defaultColor = DEFAULT_COLOR,
    strokeWidth: defaultStroke = DEFAULT_STROKE
  } = defaults;
  return ({
    size = defaultSize,
    color = defaultColor,
    strokeWidth = defaultStroke
  } = {}) => /* @__PURE__ */ taro.jsx(Icon, { icon, size, color, strokeWidth });
};
const ICON_MAP = {
  Articles: createRenderer(vendors.FileText),
  Designer: createRenderer(vendors.Palette),
  Wallet: createRenderer(vendors.Wallet),
  Star: createRenderer(vendors.Star),
  ShieldCheck: createRenderer(vendors.ShieldCheck),
  Clock: createRenderer(vendors.Clock),
  Success: createRenderer(vendors.BadgeCheck),
  Notice: createRenderer(vendors.BellRing),
  ArrowRight: createRenderer(vendors.ArrowRight, { size: 16, strokeWidth: 1.6 }),
  ChevronDown: createRenderer(vendors.ChevronDown, { size: 16, strokeWidth: 1.6 }),
  PlayStart: createRenderer(vendors.Play, { size: 18, strokeWidth: 1.6 }),
  CheckDisabled: createRenderer(vendors.CircleSlash2, { size: 18, color: "#7D7D7D", strokeWidth: 1.6 }),
  Gift: createRenderer(vendors.Gift),
  Service: createRenderer(vendors.Headset),
  Setting: createRenderer(vendors.Settings)
};
function renderMemberIcon(key, options) {
  const renderer = ICON_MAP[key];
  if (renderer) {
    return renderer(options);
  }
  return ICON_MAP.Gift(options);
}
function cn(...inputs) {
  return vendors.twMerge(vendors.clsx(inputs));
}
const sizeClasses = {
  sm: "min-h-9 px-4 py-2 text-xs",
  md: "min-h-[44px] px-5 py-3 text-sm",
  lg: "min-h-[52px] px-6 py-[14px] text-base"
};
const variantClasses = {
  primary: "bg-[var(--primary)] text-[var(--primary-foreground)] shadow-[0_12px_32px_rgba(255,107,53,0.24)]",
  secondary: "bg-[#FFF2E0] text-[#2C2C2C] shadow-[0_10px_28px_rgba(215,210,199,0.32)]",
  outline: "border border-[color:var(--border)] bg-white text-[#2C2C2C]",
  ghost: "bg-transparent text-[#5B5347]"
};
const capsulePalette = {
  neutral: {
    base: "bg-[#F2E7D5] text-[#5B5347] shadow-[0_8px_20px_rgba(91,83,71,0.08)]",
    active: "bg-[#FFEDD6] text-[#2C2C2C] shadow-[0_16px_36px_rgba(255,107,53,0.18)]"
  },
  sunset: {
    base: "bg-[#FFE4CC] text-[#5B4D40] shadow-[0_10px_26px_rgba(255,131,87,0.12)]",
    active: "bg-[#FFCAA1] text-[#2C2C2C] shadow-[0_18px_40px_rgba(255,107,53,0.2)]"
  },
  lavender: {
    base: "bg-[#F2E7FF] text-[#4A3A69] shadow-[0_12px_30px_rgba(74,58,105,0.12)]",
    active: "bg-[#E3D7FF] text-[#32255A] shadow-[0_18px_40px_rgba(90,64,128,0.18)]"
  }
};
const Button = taro.forwardRef(function Button2(_a, ref) {
  var _b = _a, {
    variant = "primary",
    size = "md",
    active = false,
    block = false,
    disabled = false,
    className,
    tone = "neutral",
    activeTone,
    children,
    onClick,
    style
  } = _b, rest = __objRest(_b, [
    "variant",
    "size",
    "active",
    "block",
    "disabled",
    "className",
    "tone",
    "activeTone",
    "children",
    "onClick",
    "style"
  ]);
  var _a2, _b2, _c;
  const paletteTone = (_a2 = capsulePalette[tone]) != null ? _a2 : capsulePalette.neutral;
  const paletteActive = (_b2 = capsulePalette[activeTone != null ? activeTone : tone]) != null ? _b2 : capsulePalette.neutral;
  const variantBaseClass = variant === "capsule" ? paletteTone.base : (_c = variantClasses[variant]) != null ? _c : variantClasses.primary;
  const variantActiveClass = variant === "capsule" && active ? paletteActive.active : null;
  const radiusClass = variant === "capsule" ? "rounded-full" : "rounded-[24px]";
  const interactionClass = disabled ? "pointer-events-none opacity-40" : "active:scale-[0.98]";
  const layoutClass = block ? "flex w-full" : "inline-flex";
  const capsuleInlineStyle = variant === "capsule" ? (() => {
    const palette = active ? paletteActive : paletteTone;
    const bgMatch = palette.base.match(/bg-\[([^\]]+)\]/);
    const textMatch = palette.base.match(/text-\[([^\]]+)\]/);
    const activeBgMatch = palette.active.match(/bg-\[([^\]]+)\]/);
    const activeTextMatch = palette.active.match(/text-\[([^\]]+)\]/);
    const backgroundColor = active ? (activeBgMatch == null ? void 0 : activeBgMatch[1]) || (bgMatch == null ? void 0 : bgMatch[1]) : bgMatch == null ? void 0 : bgMatch[1];
    const color = active ? (activeTextMatch == null ? void 0 : activeTextMatch[1]) || (textMatch == null ? void 0 : textMatch[1]) : textMatch == null ? void 0 : textMatch[1];
    return __spreadValues({
      backgroundColor,
      color
    }, style);
  })() : style;
  return /* @__PURE__ */ taro.jsx(
    taro.View,
    __spreadProps(__spreadValues({
      ref,
      className: cn(
        layoutClass,
        "select-none items-center justify-center gap-2 font-semibold tracking-tight transition-all duration-200 ease-out",
        radiusClass,
        sizeClasses[size],
        variantBaseClass,
        variantActiveClass,
        interactionClass,
        className
      ),
      style: capsuleInlineStyle,
      onClick: (event) => {
        if (disabled)
          return;
        onClick == null ? void 0 : onClick(event);
      }
    }, rest), {
      children
    })
  );
});
Button.displayName = "Button";
const highlightTemplates = [{
  id: "highlight-1",
  title: "AIGC新品盘点",
  description: "本周模型更新速递，速览三款值得关注的生成式AI新品。",
  image: "https://picsum.photos/800/500?random=1",
  ctaLabel: "查看亮点"
}, {
  id: "highlight-2",
  title: "Prompt 临摹室",
  description: "精选 5 条高转化提问模板，立刻优化你的工作流程。",
  image: "https://picsum.photos/800/500?random=2",
  ctaLabel: "获取模板"
}, {
  id: "highlight-3",
  title: "副业案例拆解",
  description: "从 0 到 1 的 AI 服务闭环，拆解本周最火副业打法。",
  image: "https://picsum.photos/800/500?random=3",
  ctaLabel: "学习路径"
}, {
  id: "highlight-4",
  title: "AI 视频实验室",
  description: "Runway 最新镜头提示词，60 秒内生成电影感短片。",
  image: "https://picsum.photos/800/500?random=4",
  ctaLabel: "即刻试试"
}, {
  id: "highlight-5",
  title: "自动化手账",
  description: "把重复工作交给机器人，Notion + Zapier 一站式流程。",
  image: "https://picsum.photos/800/500?random=5",
  ctaLabel: "领取流程"
}, {
  id: "highlight-6",
  title: "高速学习清单",
  description: "30 分钟精读路线，覆盖 AI 市场、产品与增长。",
  image: "https://picsum.photos/800/500?random=6",
  ctaLabel: "开启学习"
}, {
  id: "highlight-7",
  title: "创作者工作坊",
  description: "Midjourney + ElevenLabs 联动，打造个人品牌素材库。",
  image: "https://picsum.photos/800/500?random=7",
  ctaLabel: "进入工作坊"
}];
const hotTopics = [{
  id: "topic-1",
  title: "GPT-4o vs Claude 3 Opus",
  subtitle: "深度对比分析",
  image: "https://picsum.photos/600/400?random=11"
}, {
  id: "topic-2",
  title: "AI视频生成竞赛",
  subtitle: "最新技术进展",
  image: "https://picsum.photos/600/400?random=12"
}, {
  id: "topic-3",
  title: "如何为你的AI服务定价",
  subtitle: "实用指南与策略",
  image: "https://picsum.photos/600/400?random=13"
}];
const mustRead = [{
  id: "article-1",
  title: "精通Prompt Engineering：1小时入门到实践",
  duration: "阅读时长: 15分钟",
  difficulty: "入门",
  image: "https://picsum.photos/200/200?random=21"
}, {
  id: "article-2",
  title: "你的第一个AI副业：从0到1的保姆级教程",
  duration: "阅读时长: 45分钟",
  difficulty: "中级",
  image: "https://picsum.photos/200/200?random=22",
  locked: true
}, {
  id: "article-3",
  title: "Midjourney进阶技巧：如何生成商用级图片",
  duration: "阅读时长: 25分钟",
  difficulty: "中级",
  image: "https://picsum.photos/200/200?random=23"
}, {
  id: "article-4",
  title: "ChatGPT API 实战：搭建自己的智能客服",
  duration: "阅读时长: 50分钟",
  difficulty: "高级",
  image: "https://picsum.photos/200/200?random=24",
  locked: true
}, {
  id: "article-5",
  title: "AI工具组合拳：提升10倍工作效率的秘诀",
  duration: "阅读时长: 20分钟",
  difficulty: "入门",
  image: "https://picsum.photos/200/200?random=25"
}, {
  id: "article-6",
  title: "打造个人AI知识库：Notion + ChatGPT联动",
  duration: "阅读时长: 35分钟",
  difficulty: "中级",
  image: "https://picsum.photos/200/200?random=26"
}, {
  id: "article-7",
  title: "AI视频剪辑革命：Runway Gen-3完全指南",
  duration: "阅读时长: 30分钟",
  difficulty: "中级",
  image: "https://picsum.photos/200/200?random=27",
  locked: true
}];
const profileOverview = {
  name: "王立",
  avatar: "https://picsum.photos/160/160?random=12",
  isMember: true
};
const membershipSummary = {
  planName: "觉醒者会员 · 年卡",
  renewalDate: "2026-01-31",
  trialUsed: 1,
  trialTotal: 3,
  streakDays: 12,
  nextReward: "再打卡 3 天解锁「专属营收模板」"
};
const trainingCampEntry = {
  id: "camp-2025-q4",
  title: "AI 觉醒训练营 · 14 天实战",
  description: "陪跑式学习，完成任务即可返现学费",
  highlight: "第 6 期｜11 月 10 日开营",
  cover: "https://picsum.photos/680/320?random=60",
  url: "/pages/camp/index"
};
const benefitGrid = [{
  id: "benefit-card",
  label: "亲友卡",
  icon: "Gift",
  description: "赠送好友试读"
}, {
  id: "benefit-free",
  label: "免费学习",
  icon: "Shield",
  description: "每周精选课程"
}, {
  id: "benefit-coupon",
  label: "优惠券",
  icon: "Coupon",
  description: "活动立减"
}, {
  id: "benefit-code",
  label: "激活码",
  icon: "Star",
  description: "兑换高级会员"
}];
const serviceGrid = [{
  id: "service-support",
  label: "客服中心",
  icon: "Service",
  url: "/pages/support/index"
}, {
  id: "service-setting",
  label: "设置",
  icon: "Setting",
  url: "/pages/setting/index"
}, {
  id: "service-favorite",
  label: "我的收藏",
  icon: "Gift",
  url: "/pages/favorites/index"
}, {
  id: "service-reading",
  label: "阅读记录",
  icon: "Clock",
  url: "/pages/history/index"
}];
const handbooks = [{
  id: 1,
  title: "Midjourney新手入门：从0到1生成你的第一张AI绘画",
  description: "本手册将带你快速上手Midjourney，通过详细的步骤教学和提示词技巧，帮助你轻松创作出惊艳的AI艺术作品。",
  tags: [{
    label: "AI绘画",
    colorClass: "bg-blue-100 text-blue-600"
  }, {
    label: "新手入门",
    colorClass: "bg-teal-100 text-teal-600"
  }],
  views: "1.2k",
  likes: "345"
}, {
  id: 2,
  title: "ChatGPT高效提问技巧：让AI化身你的私人专家",
  description: "掌握结构化提问、角色扮演、追问技巧等多种方法，让ChatGPT的回答更精准、更有深度，成为你工作学习的得力助手。",
  tags: [{
    label: "效率工具",
    colorClass: "bg-indigo-100 text-indigo-600"
  }, {
    label: "进阶技巧",
    colorClass: "bg-amber-100 text-amber-600"
  }],
  views: "980",
  likes: "210"
}, {
  id: 3,
  title: "Runway Gen-2视频生成实战：一键生成电影级短片",
  description: "从文本到视频，从图片到视频，本手册将详细拆解Runway Gen-2的各项功能，助你快速掌握AI视频生成的核心玩法。",
  tags: [{
    label: "AI视频",
    colorClass: "bg-rose-100 text-rose-600"
  }],
  views: "855",
  likes: "188"
}, {
  id: 4,
  title: "利用AI制作数字分身：开口说话的虚拟形象",
  description: "无需复杂设备，只需一张照片和一段音频，教你使用HeyGen等工具轻松创建属于自己的数字分身，应用于短视频和在线课程。",
  tags: [{
    label: "数字人",
    colorClass: "bg-green-100 text-green-600"
  }, {
    label: "副业变现",
    colorClass: "bg-sky-100 text-sky-600"
  }],
  views: "2.5k",
  likes: "672"
}];
const weekLabels = ["日", "一", "二", "三", "四", "五", "六"];
const checkedDays = [1, 2, 3, 4, 5];
const futureDays = [6, 7];
const checkinSteps = [{
  title: "1. 报名课程",
  description: "首先，报名参加30天挑战。",
  emoji: "🎓"
}, {
  title: "2. 每日打卡",
  description: "完成每日学习任务并打卡。",
  emoji: "🗓️"
}, {
  title: "3. 获取返现",
  description: "完成挑战即可获得学费返现。",
  emoji: "💰"
}];
const checkinRules = ["1. 打卡时间为每日00:00至23:59。", "2. 必须完成当日所有指定学习内容方可视为有效打卡。", "3. 挑战期间最多允许补卡1次，补卡需额外付费。", "4. 连续30天成功打卡，即可在活动结束后7个工作日内收到全额学费返现。"];
const articleMap = {
  "1": {
    id: "1",
    title: "掌握AI：将你的技能变现的完整指南",
    author: "张晓明",
    date: "2024年10月26日",
    heroImage: "https://picsum.photos/800/500?random=101",
    preview: ["在当今快速发展的技术环境中，人工智能（AI）已经从一个小众的学术领域转变为各行各业创新的强大引擎。对于终身学习者和雄心勃勃的专业人士来说，掌握AI工具不仅仅是保持相关性——而是释放前所未有的创造力、效率和财务增长机会。", "这份综合指南旨在成为你的路线图。我们将揭开AI世界的神秘面纱，向你介绍强大而易用的工具，并提供可操作的策略，将你新获得的技能转化为有利可图的副业。无论你是作家、设计师、营销人员还是企业家，AI时代已经到来，对于那些准备抓住机会的人来说，它充满了潜力。"],
    lockedSummary: "下一部分深入探讨具体的变现模式，包括AI驱动的内容创作、自动化自由职业服务，以及构建利基AI驱动产品。我们将介绍成功创作者的案例研究，他们通过利用这些确切的方法每月产生五位数的收入。"
  }
};
function SectionHeader({ title, actionText, onAction }) {
  return /* @__PURE__ */ taro.jsxs(taro.View, { className: "flex items-center justify-between px-4 pt-5 pb-3", children: [
    /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-lg font-bold text-[#1A1A1A]", children: title }),
    actionText ? /* @__PURE__ */ taro.jsxs(
      taro.View,
      {
        className: "flex items-center gap-0.5 text-sm font-medium text-[#FF6B35]",
        onClick: onAction,
        children: [
          /* @__PURE__ */ taro.jsx(taro.Text, { children: actionText }),
          /* @__PURE__ */ taro.jsx(taro.Text, { className: "text-base", children: "›" })
        ]
      }
    ) : null
  ] });
}
exports.BottomNav = BottomNav;
exports.Button = Button;
exports.Icon = Icon;
exports.SectionHeader = SectionHeader;
exports.articleMap = articleMap;
exports.benefitGrid = benefitGrid;
exports.checkedDays = checkedDays;
exports.checkinRules = checkinRules;
exports.checkinSteps = checkinSteps;
exports.futureDays = futureDays;
exports.handbooks = handbooks;
exports.highlightTemplates = highlightTemplates;
exports.hotTopics = hotTopics;
exports.memberDefaultFilters = memberDefaultFilters;
exports.memberTabContentMap = memberTabContentMap;
exports.memberTabContents = memberTabContents;
exports.memberZoneHero = memberZoneHero;
exports.membershipSummary = membershipSummary;
exports.mustRead = mustRead;
exports.profileOverview = profileOverview;
exports.renderMemberIcon = renderMemberIcon;
exports.serviceGrid = serviceGrid;
exports.trainingCampEntry = trainingCampEntry;
exports.useBottomNavVisibility = useBottomNavVisibility;
exports.weekLabels = weekLabels;
//# sourceMappingURL=common.js.map
