import { WorkflowCanvas } from './components/WorkflowCanvas'

export default function App() {
  return (
    <div className="min-h-dvh bg-zinc-50 text-zinc-900">
      <div className="flex min-h-dvh flex-col">
        <header className="border-b border-zinc-200 bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white shadow-sm">
                <span className="text-sm font-semibold">W</span>
              </div>
              <div>
                <div className="text-sm font-semibold tracking-tight">Workflow Builder</div>
                <div className="text-xs text-zinc-500">Create simple trigger → action automations</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                className="inline-flex items-center rounded-xl bg-zinc-900 px-3 py-2 text-sm font-medium text-white shadow-sm hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
              >
                Create Workflow
              </button>

              <div className="h-9 w-9 rounded-full border border-zinc-200 bg-zinc-100" aria-label="Profile" />
            </div>
          </div>
        </header>

        <div className="mx-auto flex w-full max-w-6xl flex-1 gap-6 px-4 py-6">
          <aside className="w-72 shrink-0">
            <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold">Workflows</div>
                <button
                  type="button"
                  className="inline-flex items-center rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-900 shadow-sm hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
                >
                  New Workflow
                </button>
              </div>

              <nav className="mt-3 space-y-1">
                {['Email Logger', 'Notification Flow', 'Test Workflow'].map((name, idx) => (
                  <button
                    key={name}
                    type="button"
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 ${
                      idx === 0 ? 'bg-zinc-50 font-medium text-zinc-900' : 'text-zinc-700'
                    }`}
                  >
                    <span>{name}</span>
                    {idx === 0 ? <span className="text-xs text-zinc-500">Active</span> : null}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          <main className="min-w-0 flex-1">
            <div className="rounded-2xl border border-zinc-200 bg-white shadow-sm">
              <div className="border-b border-zinc-200 px-5 py-4">
                <div className="text-sm font-semibold">Canvas</div>
                <div className="mt-0.5 text-sm text-zinc-600">Build your workflow by selecting a trigger and an action.</div>
              </div>

              <div className="bg-zinc-50 p-6">
                <div className="mx-auto max-w-xl">
                  {/* UI-first MVP canvas */}
                  <WorkflowCanvas />
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}