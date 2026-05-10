export async function POST() {
  return Response.json({
    message:
      "Billing portal scaffold. Для ЮKassa recurring нужно подключить автоплатежи/сохранение payment_method и страницу управления подпиской."
  })
}
