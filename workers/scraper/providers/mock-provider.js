export async function scrapeWithMock({ url, platform }) {
  return {
    platform,
    url,
    title: platform === "ozon" ? "Ozon товар" : "Wildberries товар",
    price: 2490,
    rating: 4.7,
    reviews: 12431,
    description:
      "Mock snapshot. Подключите реальный provider для production данных.",
    characteristics: {
      material: "unknown",
      color: "unknown"
    },
    images: [],
    raw: {
      provider: "mock"
    }
  }
}
