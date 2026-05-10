async function sendTelegramMessage(chatId, text) {
  const token = process.env.TELEGRAM_BOT_TOKEN

  if (!token) {
    throw new Error("TELEGRAM_BOT_TOKEN не задан.")
  }

  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "HTML"
    })
  })
}

export async function POST(request) {
  try {
    const update = await request.json()
    const message = update.message
    const chatId = message?.chat?.id
    const text = message?.text || ""

    if (!chatId) {
      return Response.json({ ok: true })
    }

    if (text.startsWith("/start")) {
      await sendTelegramMessage(
        chatId,
        "👋 Привет! Я MarketHelper Bot.\n\nКоманды:\n/analyze — анализ карточки\n/generate — генерация описания\n/profit — калькулятор прибыли\n/keywords — SEO ключи"
      )
    } else if (text.startsWith("/analyze")) {
      await sendTelegramMessage(
        chatId,
        "Вставьте ссылку WB/Ozon после команды:\n/analyze https://..."
      )
    } else if (text.startsWith("/generate")) {
      await sendTelegramMessage(
        chatId,
        "Скоро здесь будет AI генерация описаний прямо из Telegram."
      )
    } else if (text.startsWith("/profit")) {
      await sendTelegramMessage(
        chatId,
        "Скоро здесь будет быстрый расчёт прибыли."
      )
    } else if (text.startsWith("/keywords")) {
      await sendTelegramMessage(
        chatId,
        "Скоро здесь будет генерация SEO ключей."
      )
    } else {
      await sendTelegramMessage(
        chatId,
        "Не понял команду. Напишите /start"
      )
    }

    return Response.json({ ok: true })
  } catch (error) {
    return Response.json(
      { error: error?.message || "Telegram webhook error." },
      { status: 500 }
    )
  }
}
