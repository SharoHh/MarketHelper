import { createClient } from "@supabase/supabase-js"

function getAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !serviceKey) {
    return null
  }

  return createClient(url, serviceKey)
}

export async function POST(request) {
  try {
    const body = await request.json()

    const event = body.event
    const payment = body.object

    if (!payment?.id) {
      return Response.json({ ok: true })
    }

    const supabase = getAdminClient()

    if (!supabase) {
      return Response.json(
        { error: "SUPABASE_SERVICE_ROLE_KEY или NEXT_PUBLIC_SUPABASE_URL не заданы." },
        { status: 500 }
      )
    }

    const userId = payment.metadata?.user_id
    const plan = payment.metadata?.plan || "pro"

    await supabase.from("payments").upsert({
      yookassa_payment_id: payment.id,
      user_id: userId || null,
      status: payment.status,
      amount: payment.amount || null,
      event,
      raw: payment
    }, {
      onConflict: "yookassa_payment_id"
    })

    if (event === "payment.succeeded" && payment.status === "succeeded" && userId) {
      const now = new Date()
      const expires = new Date(now)
      expires.setMonth(expires.getMonth() + 1)

      await supabase.from("profiles").upsert({
        user_id: userId,
        plan,
        pro_expires_at: expires.toISOString(),
        updated_at: now.toISOString()
      }, {
        onConflict: "user_id"
      })
    }

    return Response.json({ ok: true })
  } catch (error) {
    return Response.json(
      { error: error?.message || "Webhook error" },
      { status: 500 }
    )
  }
}
