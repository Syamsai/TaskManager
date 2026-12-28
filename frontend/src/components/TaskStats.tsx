import type { Task } from '../types'

export function TaskStats({ tasks }: { tasks: Task[] }) {
  const completed = tasks.filter((task) => task.status === 'completed').length
  const stats = [
    { label: 'Total', value: tasks.length },
    { label: 'Completed', value: completed },
    { label: 'Pending', value: tasks.length - completed },
  ]

  return (
    <section className="stats" aria-label="Task statistics">
      {stats.map((stat) => <div className="stat" key={stat.label}><span>{stat.label}</span><strong>{stat.value}</strong></div>)}
    </section>
  )
}
