/*
 * Interface text in English and Chinese.
 * Personal content (greeting, message, tagline) lives in data/config.json.
 * Placeholders such as {name} are filled in by KopiApp.tr().
 */
window.KOPI_I18N = {
  en: {
    skipToContent: "Skip to content",
    langToggleText: "中文",
    langToggleLabel: "切换到中文 (Switch to Chinese)",
    themeToDark: "Switch to dark mode",
    themeToLight: "Switch to light mode",
    loading: "Brewing…",
    loadError:
      "Sorry, this page couldn't load its settings. If you opened the file directly, please run it through a local web server instead (see README).",

    tipHeading: "Buy me a virtual kopi",
    tipSubheading: "Pick an amount. Every cup is appreciated!",
    amountLegend: "Choose an amount",
    customLabel: "Custom",
    customEmoji: "✏️",
    customSub: "Your choice",
    customAmountLabel: "Your amount ({currency})",
    customHint: "Between {min} and {max}",
    errorInvalid: "Please enter a valid amount.",
    errorRange: "Please enter an amount between {min} and {max}.",
    errorDecimals: "Please use no more than 2 decimal places.",
    payWith: "Send {amount} with PayPal",
    payNote:
      "You'll continue to PayPal to pay securely. You can check the amount there before sending.",
    disclaimerTitle: "Please note",
    disclaimer:
      "Buying me a kopi is entirely voluntary and is a gesture of personal appreciation. It is not a payment for services or a charitable donation. No goods, services or preferential treatment are promised in return.",
    configNotice:
      "Site owner: the PayPal link has not been set up yet. Edit tipping.paypal.linkTemplate in data/config.json.",
    opensNewTab: "(opens in a new tab)",

    thanksMessage: "Thanks for stopping by. A thank-you is always enough. ☕",

    unavailableTitle: "This page isn't available",
    unavailableText: "There's nothing to see here right now.",
    backHome: "Back to the homepage",

    footerMade: "Made with ☕ in Singapore"
  },

  zh: {
    skipToContent: "跳到主要内容",
    langToggleText: "EN",
    langToggleLabel: "Switch to English (切换到英文)",
    themeToDark: "切换到深色模式",
    themeToLight: "切换到浅色模式",
    loading: "冲泡中…",
    loadError:
      "抱歉，页面无法加载设置。如果你是直接打开文件，请改用本地网页服务器运行（见 README）。",

    tipHeading: "请我喝杯虚拟 kopi",
    tipSubheading: "选择一个金额，每一杯都让我很感激！",
    amountLegend: "选择金额",
    customLabel: "自定义",
    customEmoji: "✏️",
    customSub: "随心意",
    customAmountLabel: "你的金额（{currency}）",
    customHint: "介于 {min} 至 {max} 之间",
    errorInvalid: "请输入有效的金额。",
    errorRange: "请输入介于 {min} 至 {max} 之间的金额。",
    errorDecimals: "最多只能有两位小数。",
    payWith: "通过 PayPal 支付 {amount}",
    payNote: "你将前往 PayPal 安全付款，付款前可以在那里确认金额。",
    disclaimerTitle: "温馨提示",
    disclaimer:
      "请我喝杯 kopi 完全出于自愿，是对我个人的一份心意。这并非服务费，也不是慈善捐款。我不会因此承诺提供任何商品、服务或特别待遇。",
    configNotice:
      "站长提示：尚未设置 PayPal 链接。请编辑 data/config.json 中的 tipping.paypal.linkTemplate。",
    opensNewTab: "（在新标签页打开）",

    thanksMessage: "谢谢你来坐坐。一句谢谢就够啦！☕",

    unavailableTitle: "此页面暂不开放",
    unavailableText: "这里暂时没有内容。",
    backHome: "返回首页",

    footerMade: "在新加坡用 ☕ 制作"
  }
};
