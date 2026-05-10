import { getMonthlyUsage, getUserPlan, PLAN_LIMITS } from "../../../../lib/usageGuard"

export async function POST(request) {
  try {
    const { user_id } = await request.json()

    if (!user_id) {
      return Response.json(
        { error: "user_id не указан" },
        { status: 400 }
      )
    }

    const plan = await getUserPlan(user_id)
    const usage = await getMonthlyUsage(user_id)
    const limits = PLAN_LIMITS[plan] || PLAN_LIMITS.free

    return Response.json({
      plan,
      usage,
      limits
    })
  } catch (error) {
    return Response.json(
      { error: error?.message || "Ошибка загрузки usage" },
      { status: 500 }
    )
  }
}
