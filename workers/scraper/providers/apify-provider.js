export async function scrapeWithApify({ url, platform }) {
  const token = process.env.APIFY_TOKEN

  if (!token) {
    throw new Error("APIFY_TOKEN не задан.")
  }

  // Scaffold:
  // 1. Создайте/выберите Apify Actor для WB/Ozon.
  // 2. Передайте URL в actor input.
  // 3. Заберите dataset items.
  //
  // Документация Apify:
  // https://docs.apify.com/api/v2

  throw new Error(
    "Apify provider scaffold готов. Укажите actorId и mapping под нужный dataset."
  )
}
