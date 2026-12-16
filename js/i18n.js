/*
 * Interface text in English and Chinese.
 * Personal content (greeting, message, amounts, donations) lives in data/*.json.
 * Placeholders such as {amount} are filled in by KopiApp.tr().
 */
window.KOPI_I18N = {
  en: {
    skipToContent: "Skip to content",
    navHome: "Home",
    navGiving: "My Giving Journey",
    navLabel: "Main",
    langToggleText: "中文",
    langToggleLabel: "切换到中文 (Switch to Chinese)",
    themeToDark: "Switch to dark mode",
    themeToLight: "Switch to light mode",
    loading: "Brewing…",
    loadError:
      "Sorry, this page couldn't load its settings. If you opened the file directly, please run it through a local web server instead (see README).",

    /* Home */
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
      "Tips are voluntary personal gifts to me. They are not charitable donations, are not tax-deductible, and are not collected for, or set aside for, any charity.",
    configNotice:
      "Site owner: the PayPal link has not been set up yet. Edit tipping.paypal.linkTemplate in data/config.json.",
    givingTeaser: "Want to see causes I support with my own money?",
    givingTeaserLink: "Visit My Giving Journey →",
    opensNewTab: "(opens in a new tab)",

    /* Giving */
    givingTitle: "My Giving Journey",
    givingDisclaimerTitle: "Kept separate from tips",
    givingDisclaimer:
      "These are donations I made personally, with my own money. Tips received on this website are personal gifts to me. They are not collected for these charities, and they are not set aside for charity.",
    sampleBanner:
      "Sample data: replace data/giving.json and the receipt images with your own records.",
    statTotal: "Total given",
    statDonations: "Donations",
    statCharities: "Charities",
    filterYear: "Year",
    filterAll: "All years",
    visitWebsite: "Official website",
    viewReceipt: "View receipt",
    noReceipt: "Receipt not available",
    receiptRedacted: "Personal details on receipts have been redacted.",
    receiptDialogTitle: "Receipt: {charity}, {date}",
    openReceipt: "Open in new tab",
    close: "Close",
    emptyState: "No donations to show for this period.",

    footerMade: "Made with ☕ in Singapore"
  },

  zh: {
    skipToContent: "跳到主要内容",
    navHome: "首页",
    navGiving: "我的公益之路",
    navLabel: "主导航",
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
      "打赏是自愿给我个人的心意，并非慈善捐款，不可扣税，也不会代任何慈善机构收取或拨作慈善用途。",
    configNotice:
      "站长提示：尚未设置 PayPal 链接。请编辑 data/config.json 中的 tipping.paypal.linkTemplate。",
    givingTeaser: "想看看我自掏腰包支持的公益机构吗？",
    givingTeaserLink: "查看我的公益之路 →",
    opensNewTab: "（在新标签页打开）",

    givingTitle: "我的公益之路",
    givingDisclaimerTitle: "与打赏完全分开",
    givingDisclaimer:
      "以下是我以个人资金所做的捐款。本网站收到的打赏是给我个人的心意，不会代这些机构收取，也不会拨作慈善用途。",
    sampleBanner: "示例数据：请用你自己的记录替换 data/giving.json 和收据图片。",
    statTotal: "累计捐款",
    statDonations: "捐款次数",
    statCharities: "支持机构",
    filterYear: "年份",
    filterAll: "全部年份",
    visitWebsite: "官方网站",
    viewReceipt: "查看收据",
    noReceipt: "暂无收据",
    receiptRedacted: "收据上的个人资料已遮盖。",
    receiptDialogTitle: "收据：{charity}，{date}",
    openReceipt: "在新标签页打开",
    close: "关闭",
    emptyState: "此期间没有捐款记录。",

    footerMade: "在新加坡用 ☕ 制作"
  }
};
