export const locales = ["en", "ru"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export const copy = {
  en: {
    metaTitle: "Samurai Cash — Premium iGaming Affiliate Program",
    metaDescription:
      "60–80% Revenue Share. Automatic daily USDT payouts. Seven days a week, including weekends and public holidays.",
    navBenefits: "Benefits",
    navPayouts: "Payouts",
    navReferral: "Referral Program",
    navFaq: "FAQ",
    navContact: "Contact",
    langEn: "EN",
    langRu: "RU",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    heroKicker: "PREMIUM IGAMING AFFILIATE PROGRAM",
    heroTitle: "Your Traffic.\nYour Money.\nEvery Day is Payday.",
    heroLead:
      "60–80% Revenue Share. Automatic daily USDT payouts. Seven days a week, including weekends and public holidays.",
    ctaManager: "Contact Affiliate Manager",
    figures: [
      ["60–80%", "Revenue Share"],
      ["365", "Payout days a year"],
      ["$30", "Minimum payout"],
      ["5%", "Referral commission"],
      ["USDT", "Major blockchain networks"],
      ["GLOBAL", "Individually approved GEOs"],
    ],
    benefitsTitle: "Built for Professional Affiliates.",
    benefits: [
      ["Competitive Revenue Share", "Earn between 60% and 80% according to your agreed commercial terms."],
      ["Automatic Daily Payouts", "Receive eligible commissions automatically every day."],
      ["Low Payout Threshold", "Minimum payout of just $30."],
      ["Flexible Crypto Payments", "Receive payments in USDT through major blockchain networks."],
      ["International GEO Coverage", "Discuss your target markets and traffic sources directly with your affiliate manager."],
      ["Individual Cooperation", "Commercial terms tailored to your traffic and business requirements."],
    ],
    payoutsTitle: "Money Has No Weekends.",
    payoutsLead:
      "Monday or Sunday. A regular working day or a public holiday. Samurai Cash processes automatic payouts every day.",
    payoutsFacts: ["365 days a year.", "Minimum payout: $30.", "Payment currency: USDT."],
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    payoutDay: "Payout",
    referralTitle: "Your Network. Your Additional Revenue.",
    referralLead:
      "Refer professional affiliates to Samurai Cash and receive 5% of their earnings under the referral program terms.",
    referralCta: "Explore Referral Program",
    geoTitle: "Global Opportunities. Individual Approach.",
    geoLead:
      "We work with international affiliates. GEOs and traffic sources are reviewed individually to establish suitable commercial terms and ensure regulatory compliance.",
    geoNote: "Contact your affiliate manager to discuss your traffic.",
    geoCta: "Discuss Your Traffic",
    howTitle: "HOW IT WORKS",
    steps: [
      ["01 — Contact", "Write your affiliate manager on Telegram."],
      ["02 — Discuss Your Terms", "Agree on commercial terms, GEOs and traffic sources with your manager."],
      ["03 — Launch", "Start approved promotional campaigns."],
      ["04 — Get Paid Daily", "Receive eligible commissions automatically in USDT."],
    ],
    faqTitle: "FAQ",
    faq: [
      ["What Revenue Share rates do you offer?", "Between 60% and 80%, depending on agreed commercial terms."],
      ["How often are payments processed?", "Automatically every day, including weekends and public holidays."],
      ["What is the minimum payout?", "$30."],
      ["Which payment methods are available?", "USDT through major supported blockchain networks."],
      ["Which GEOs do you accept?", "GEOs and traffic sources are approved individually. Contact your affiliate manager."],
      [
        "Do you have a referral program?",
        "Yes. The referral commission is 5% of the referred affiliate’s earnings, subject to the program terms.",
      ],
    ],
    finalTitle: "SAMURAI CASH",
    finalLead: "Every Day Is Payday.",
    footerTerms: "Affiliate Terms & Conditions",
    footerPrivacy: "Privacy Policy",
    footerRg: "Responsible Gambling",
    footerContact: "Contact",
    age: "18+",
    ageNotice: "18+ only.",
    cooperation:
      "Cooperation is subject to approved jurisdictions, applicable regulations and affiliate terms.",
    contactTitle: "Contact",
    contactPlaceholder: "Telegram is not connected.",
    contactReady: "Contact the affiliate manager on Telegram.",
    analyticsOff: "Analytics is not connected.",
    legalPending: "This document is not published yet. No company details have been added.",
    backHome: "Back to Samurai Cash",
  },
  ru: {
    metaTitle: "Samurai Cash — премиальная партнёрская программа iGaming",
    metaDescription:
      "От 60% до 80% Revenue Share. Автоматические выплаты в USDT каждый день, включая выходные и праздники.",
    navBenefits: "Преимущества",
    navPayouts: "Выплаты",
    navReferral: "Реферальная программа",
    navFaq: "FAQ",
    navContact: "Контакты",
    langEn: "EN",
    langRu: "RU",
    menuOpen: "Открыть меню",
    menuClose: "Закрыть меню",
    heroKicker: "ПРЕМИАЛЬНАЯ ПАРТНЁРСКАЯ ПРОГРАММА IGAMING",
    heroTitle: "Твой трафик.\nТвои деньги.\nКаждый день.",
    heroLead:
      "От 60% до 80% Revenue Share. Автоматические выплаты в USDT каждый день, включая выходные и праздники.",
    ctaManager: "Связаться с менеджером",
    figures: [
      ["60–80%", "Revenue Share"],
      ["365", "Дней выплат в году"],
      ["$30", "Минимальная выплата"],
      ["5%", "Реферальная программа"],
      ["USDT", "Популярные блокчейн-сети"],
      ["GLOBAL", "Индивидуальное согласование GEO"],
    ],
    benefitsTitle: "Создано для профессиональных вебмастеров.",
    benefits: [
      ["Revenue Share от 60% до 80%", "Конкурентные ставки в соответствии с индивидуальными условиями сотрудничества."],
      ["Автоматические ежедневные выплаты", "Получай доступное к выплате вознаграждение автоматически каждый день."],
      ["Низкий порог выплаты", "Минимальная сумма выплаты — всего $30."],
      ["Удобные криптовалютные выплаты", "Получай выплаты в USDT через популярные блокчейн-сети."],
      ["Международное GEO", "Согласовывай интересующие рынки и источники трафика напрямую с менеджером."],
      ["Индивидуальное сотрудничество", "Коммерческие условия с учётом особенностей твоего трафика."],
    ],
    payoutsTitle: "У денег нет выходных.",
    payoutsLead:
      "Понедельник или воскресенье. Рабочий день или праздник. Samurai Cash производит автоматические выплаты каждый день.",
    payoutsFacts: ["365 дней в году.", "Минимальная выплата — $30.", "Валюта выплат — USDT."],
    days: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
    payoutDay: "Выплата",
    referralTitle: "Твои контакты. Твой дополнительный доход.",
    referralLead:
      "Приглашай вебмастеров в Samurai Cash и получай 5% от их партнёрского дохода согласно условиям реферальной программы.",
    referralCta: "Узнать подробнее",
    geoTitle: "Международные возможности. Индивидуальный подход.",
    geoLead:
      "Мы работаем с партнёрами по всему миру. GEO и источники трафика согласовываются индивидуально с учётом коммерческих условий и требований законодательства.",
    geoNote: "Обсуди свой трафик с affiliate-менеджером.",
    geoCta: "Обсудить трафик",
    howTitle: "КАК ЭТО РАБОТАЕТ",
    steps: [
      ["01 — Контакт", "Напиши affiliate-менеджеру в Telegram."],
      ["02 — Согласование условий", "Обсуди коммерческие условия, GEO и источники трафика с менеджером."],
      ["03 — Запуск", "Запусти согласованные рекламные кампании."],
      ["04 — Ежедневные выплаты", "Получай доступное к выплате вознаграждение автоматически в USDT."],
    ],
    faqTitle: "FAQ",
    faq: [
      ["Какой процент Revenue Share вы предлагаете?", "От 60% до 80%, в зависимости от согласованных коммерческих условий."],
      ["Как часто производятся выплаты?", "Автоматически каждый день, включая выходные и праздники."],
      ["Какая минимальная сумма выплаты?", "$30."],
      ["Какие способы выплат доступны?", "USDT через популярные поддерживаемые блокчейн-сети."],
      ["Какие GEO вы принимаете?", "GEO и источники трафика согласовываются индивидуально. Свяжись с менеджером."],
      [
        "Есть ли реферальная программа?",
        "Да. Вознаграждение составляет 5% от дохода приглашённого вебмастера согласно условиям программы.",
      ],
    ],
    finalTitle: "SAMURAI CASH",
    finalLead: "Каждый день — день выплат.",
    footerTerms: "Условия партнёрской программы",
    footerPrivacy: "Политика конфиденциальности",
    footerRg: "Ответственная игра",
    footerContact: "Контакты",
    age: "18+",
    ageNotice: "Только 18+.",
    cooperation:
      "Сотрудничество возможно в согласованных юрисдикциях, с учётом применимого законодательства и условий партнёрской программы.",
    contactTitle: "Контакты",
    contactPlaceholder: "Telegram не подключён.",
    contactReady: "Свяжитесь с affiliate-менеджером в Telegram.",
    analyticsOff: "Аналитика не подключена.",
    legalPending: "Этот документ ещё не опубликован. Реквизиты компании не добавлены.",
    backHome: "На главную Samurai Cash",
  },
} as const;

export function t(locale: Locale) {
  return copy[locale];
}
