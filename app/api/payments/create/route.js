import { randomUUID } from "crypto"

const YOOKASSA_API = "https://api.yookassa.ru/v3/payments"

function getAuthHeader() {
  const shopId = process.env.YOOKASSA_SHOP_ID
  const secretKey = process.env.YOOKASSA_SECRET_KEY

  if (!shopId || !secretKey) {
    return null
  }

  return "Basic " + Buffer.from(`${shopId}:${secretKey}`).toString("base64")
}

export async function POST(request) {
  try {
    const auth = getAuthHeader()

    if (!auth) {
      return Response.json(
        { error: "YOOKASSA_SHOP_ID или YOOKASSA_SECRET_KEY не заданы." },
        { status: 500 }
      )
    }

    const { user_id, email, plan, amount, billing_period } = await request.json()

    if (!user_id) {
      return Response.json(
        { error: "Не найден user_id. Пользователь должен быть авторизован." },
        { status: 400 }
      )
    }

    const appUrl =
      process.env.NEXT_PUBLIC_APP_URL ||
      process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}` ||
      "http://localhost:3000"

    const normalizedAmount = Number(amount || 1490)
    const paymentAmount = Number.isFinite(normalizedAmount) ? normalizedAmount : 1490
    const amountValue = `${paymentAmount.toFixed(2)}`

    const paymentBody = {
      amount: {
        value: amountValue,
        currency: "RUB"
      },
      capture: true,
      confirmation: {
        type: "redirect",
        return_url: `${appUrl}/payment-success`
      },
      description: `MarketHelper ${plan || "pro"} ${billing_period === "yearly" ? "на 1 год" : "на 1 месяц"}`,
      metadata: {
        user_id,
        email: email || "",
        plan: plan || "pro",
        billing_period: billing_period || "monthly"
      }
    }

    const response = await fetch(YOOKASSA_API, {
      method: "POST",
      headers: {
        Authorization: auth,
        "Idempotence-Key": randomUUID(),
        "Content-Type": "application/json"
      },
      body: JSON.stringify(paymentBody)
    })

    const data = await response.json()

    if (!response.ok) {
      return Response.json(
        { error: data?.description || data?.message || "Ошибка ЮKassa", details: data },
        { status: response.status }
      )
    }

    return Response.json({
      payment_id: data.id,
      status: data.status,
      confirmation_url: data.confirmation?.confirmation_url
    })
  } catch (error) {
    return Response.json(
      { error: error?.message || "Не удалось создать платеж." },
      { status: 500 }
    )
  }
}
