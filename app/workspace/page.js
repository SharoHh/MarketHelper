export const metadata = {
  title: "Workspace | MarketHelper",
  description: "Team collaboration workspace for ecommerce teams."
}

export default function WorkspacePage() {
  const roles = [
    {
      title: "Owner",
      desc: "Полный доступ к workspace, billing и управлению командой."
    },
    {
      title: "Manager",
      desc: "Управление проектами, AI инструментами и competitor monitor."
    },
    {
      title: "Editor",
      desc: "Работа с AI, генерациями и аналитикой."
    },
    {
      title: "Viewer",
      desc: "Только просмотр аналитики и dashboard."
    }
  ]

  const modules = [
    "Shared AI History",
    "Competitor Monitor",
    "Projects",
    "Infographics",
    "Seller Score",
    "AI Alerts",
    "Marketplace Analytics",
    "Activity Timeline"
  ]

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-violet-50 px-6 py-20">
      <section className="max-w-6xl mx-auto">
        <div className="inline-flex rounded-full bg-violet-100 text-violet-700 px-4 py-2 text-sm font-black mb-6">
          Team Collaboration
        </div>

        <h1 className="text-5xl lg:text-7xl font-black tracking-tight text-slate-950 mb-6">
          Workspace System
        </h1>

        <p className="text-xl text-slate-600 font-bold leading-8 max-w-4xl mb-10">
          Совместная работа для ecommerce-команд, агентств и seller-операторов.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-16">
          {roles.map((role) => (
            <div
              key={role.title}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="text-2xl font-black mb-3">{role.title}</div>
              <div className="text-slate-600 font-medium leading-7">
                {role.desc}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm mb-12">
          <h2 className="text-3xl font-black mb-8">
            Shared Workspace Modules
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {modules.map((module) => (
              <div
                key={module}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-5 font-black"
              >
                {module}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-3xl font-black mb-6">
              Activity Timeline
            </h2>

            <div className="space-y-4">
              {[
                "AI Seller Score запущен",
                "Добавлен новый competitor",
                "Обновлена инфографика",
                "AI Alert создан автоматически"
              ].map((item, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                >
                  <div className="font-black mb-1">{item}</div>
                  <div className="text-sm text-slate-500">
                    2 часа назад
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-3xl font-black mb-6">
              Team Invites
            </h2>

            <div className="rounded-2xl border border-dashed border-violet-300 bg-violet-50 p-8 text-center">
              <div className="text-2xl font-black mb-3">
                Invite teammates
              </div>

              <p className="text-slate-600 font-medium leading-7 mb-6">
                Добавляйте сотрудников, агентства и менеджеров в общий workspace.
              </p>

              <button className="rounded-2xl bg-violet-600 text-white px-6 py-4 font-black">
                Создать приглашение
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
