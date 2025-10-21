import { motion } from 'framer-motion'
import { Card } from '../components/ui/Card'

const columns = [
  { key: 'todo', title: 'To-Do' },
  { key: 'inprogress', title: 'In Progress' },
  { key: 'done', title: 'Done' },
]

export function FreelancerDashboard() {
  return (
    <div className="container-responsive py-8">
      <h1 className="text-2xl font-semibold mb-6">Freelancer Dashboard</h1>
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {columns.map((c, ci) => (
            <Card key={c.key} className="p-4">
              <div className="font-medium mb-3">{c.title}</div>
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    className="rounded-xl border p-3"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 + ci * 0.1 }}
                  >
                    <div className="text-sm">Design asset #{i}</div>
                    <div className="h-1.5 bg-secondary rounded-full mt-2">
                      <motion.div
                        className="h-1.5 bg-primary rounded-full"
                        initial={{ width: '0%' }}
                        animate={{ width: `${20 + i * 20}%` }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          ))}
        </div>
        <div className="lg:col-span-3 space-y-4">
          <Card className="p-4">
            <div className="font-medium mb-2">Timer</div>
            <div className="text-4xl font-semibold">00:00:00</div>
            <div className="mt-3 flex gap-2">
              <button className="px-3 py-2 bg-primary text-white rounded-2xl">Start</button>
              <button className="px-3 py-2 border rounded-2xl">Reset</button>
            </div>
          </Card>
          <Card className="p-4">
            <div className="font-medium mb-2">Earnings</div>
            <div className="text-3xl font-semibold">$4,320</div>
            <div className="text-xs opacity-60">This month</div>
          </Card>
          <Card className="p-4">
            <div className="font-medium mb-2">Calendar</div>
            <div className="grid grid-cols-7 text-center gap-1 text-xs">
              {['S','M','T','W','T','F','S'].map((d) => (
                <div key={d} className="py-1 opacity-60">{d}</div>
              ))}
              {Array.from({ length: 30 }).map((_, i) => (
                <div key={i} className={`py-1 rounded ${i === 12 ? 'bg-primary text-white' : 'bg-secondary/40'}`}>{i + 1}</div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
