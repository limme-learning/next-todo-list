export default function TasksLayout({
  children,
  stats,
  modal,
}: {
  children: React.ReactNode
  stats: React.ReactNode
  modal: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-6 lg:flex-row">
      <div className="min-w-0 flex-1">{children}</div>
      <div className="w-full shrink-0 lg:w-64">{stats}</div>
      {modal}
    </div>
  )
}
