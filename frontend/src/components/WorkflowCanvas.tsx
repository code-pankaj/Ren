import { useMemo, useState } from 'react'

type TriggerType = 'email_received' | 'webhook_received'
type ActionType = 'log_message' | 'send_notification' | 'save_data'

type WorkflowDraft = {
  trigger: TriggerType
  action: ActionType
}

const TRIGGERS: Array<{ value: TriggerType; label: string }> = [
  { value: 'email_received', label: 'Email Received' },
  { value: 'webhook_received', label: 'Webhook Received' },
]

const ACTIONS: Array<{ value: ActionType; label: string }> = [
  { value: 'log_message', label: 'Log Message' },
  { value: 'send_notification', label: 'Send Notification' },
  { value: 'save_data', label: 'Save Data' },
]

export function WorkflowCanvas() {
  const [draft, setDraft] = useState<WorkflowDraft>({
    trigger: 'email_received',
    action: 'log_message',
  })

  const triggerLabel = useMemo(() => {
    return TRIGGERS.find((t) => t.value === draft.trigger)?.label ?? 'Select trigger'
  }, [draft.trigger])

  const actionLabel = useMemo(() => {
    return ACTIONS.find((a) => a.value === draft.action)?.label ?? 'Select action'
  }, [draft.action])

  return (
    <div className="space-y-4">
      <TriggerCard
        selectedLabel={triggerLabel}
        value={draft.trigger}
        onChange={(value) => setDraft((d) => ({ ...d, trigger: value }))}
      />

      <Connector />

      <ActionCard
        selectedLabel={actionLabel}
        value={draft.action}
        onChange={(value) => setDraft((d) => ({ ...d, action: value }))}
      />

      <div className="flex justify-center">
        <AddActionButton />
      </div>
    </div>
  )
}

function CardShell(props: { title: string; subtitle: string; iconLabel: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-zinc-200 bg-white shadow-sm">
          <span className="text-sm font-semibold text-zinc-900" aria-hidden="true">
            {props.iconLabel}
          </span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="text-sm font-semibold text-zinc-900">{props.title}</div>
          <div className="mt-0.5 text-sm text-zinc-600">{props.subtitle}</div>
          <div className="mt-4">{props.children}</div>
        </div>
      </div>
    </section>
  )
}

function TriggerCard(props: {
  value: TriggerType
  selectedLabel: string
  onChange: (value: TriggerType) => void
}) {
  return (
    <CardShell title="Trigger" subtitle="When this happens" iconLabel="T">
      <label className="block text-xs font-medium text-zinc-600">Trigger type</label>
      <select
        className="mt-2 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
        value={props.value}
        onChange={(e) => props.onChange(e.target.value as TriggerType)}
        aria-label="Select trigger type"
      >
        {TRIGGERS.map((t) => (
          <option key={t.value} value={t.value}>
            {t.label}
          </option>
        ))}
      </select>

      <div className="mt-3 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs text-zinc-600">
        Selected: <span className="font-medium text-zinc-900">{props.selectedLabel}</span>
      </div>
    </CardShell>
  )
}

function ActionCard(props: {
  value: ActionType
  selectedLabel: string
  onChange: (value: ActionType) => void
}) {
  return (
    <CardShell title="Action" subtitle="Then do this" iconLabel="A">
      <label className="block text-xs font-medium text-zinc-600">Action type</label>
      <select
        className="mt-2 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
        value={props.value}
        onChange={(e) => props.onChange(e.target.value as ActionType)}
        aria-label="Select action type"
      >
        {ACTIONS.map((a) => (
          <option key={a.value} value={a.value}>
            {a.label}
          </option>
        ))}
      </select>

      <div className="mt-3 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs text-zinc-600">
        Selected: <span className="font-medium text-zinc-900">{props.selectedLabel}</span>
      </div>
    </CardShell>
  )
}

function Connector() {
  return (
    <div className="flex justify-center">
      <div className="flex flex-col items-center">
        <div className="h-2 w-2 rounded-full bg-zinc-300" aria-hidden="true" />
        <div className="h-8 w-px bg-zinc-200" aria-hidden="true" />
        <div className="h-2 w-2 rounded-full bg-zinc-300" aria-hidden="true" />
      </div>
    </div>
  )
}

function AddActionButton() {
  return (
    <button
      type="button"
      className="inline-flex w-full items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-white px-4 py-3 text-sm font-medium text-zinc-900 shadow-sm hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
    >
      + Add Action
    </button>
  )
}
