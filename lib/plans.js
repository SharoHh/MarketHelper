export const PLANS = {
  free: {
    name: "Бесплатно",
    aiDailyLimit: 10,
    trackingLimit: 0,
    features: [
      "Базовый ИИ-помощник",
      "Калькулятор прибыли"
    ]
  },

  starter: {
    name: "Базовый",
    aiDailyLimit: 80,
    trackingLimit: 10,
    features: [
      "Анализ карточек с фото",
      "Умный парсер товаров",
      "История проверок",
      "Телеграм-бот"
    ]
  },

  pro: {
    name: "Профи",
    aiDailyLimit: 500,
    trackingLimit: 100,
    features: [
      "Полный парсер маркетплейсов",
      "Отслеживание товаров и цен",
      "Анализ конкурентов",
      "Снимки карточек",
      "Уведомления об изменениях",
      "Приоритетные запросы к ИИ"
    ]
  },

  team: {
    name: "Команда",
    aiDailyLimit: 3000,
    trackingLimit: 1000,
    features: [
      "Рабочее пространство команды",
      "Доступ к API",
      "Роли и права доступа",
      "Общие проекты"
    ]
  }
}

export function hasFeature(plan, feature) {
  const config = PLANS[plan] || PLANS.free
  return config.features.includes(feature)
}
