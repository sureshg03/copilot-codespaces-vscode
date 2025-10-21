import { motion } from 'framer-motion'
import { Card } from '../components/ui/Card'
import { AISummary } from '../components/ai/AISummary'
import { chatThreads, files } from '../data/mock'

export function ClientDashboard() {
  return (
    <div className="container-responsive py-8">
      <div className="grid gap-6">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Client Dashboard</h1>
          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-2xl bg-primary text-white">New Project</button>
            <button className="px-4 py-2 rounded-2xl border">Upload File</button>
          </div>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[65, 48, 23, 92].map((p, i) => (
            <motion.div
              key={i}
              className="card p-4"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="text-sm opacity-60">Lead Conversion</div>
              <div className="text-3xl font-semibold text-primary">{p}%</div>
              <div className="text-xs opacity-60">vs last week</div>
            </motion.div>
          ))}
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <Card className="p-4 lg:col-span-2">
            <h2 className="font-medium mb-2">Sales Performance KPIs</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {["CAC", "MRR Growth", "Avg Response", "Meeting Set"].map((label) => (
                <div key={label} className="rounded-xl border p-3">
                  <div className="text-xs opacity-60">{label}</div>
                  <div className="h-2 bg-secondary rounded-full mt-2">
                    <div className="h-2 bg-primary rounded-full w-[60%]"></div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-4">
            <h2 className="font-medium mb-2">Announcement</h2>
            <p className="text-sm opacity-80">
              This area can be used to communicate general information to all clients.
            </p>
          </Card>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <Card className="p-4">
            <h2 className="font-medium mb-3">Recent Files</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {files.map((f) => (
                <a key={f.id} href={f.url} className="rounded-xl border p-3 hover:bg-secondary/40">
                  <div className="flex items-center justify-between text-sm">
                    <span>{f.name}</span>
                    <span className="text-xs opacity-60">{f.version}</span>
                  </div>
                </a>
              ))}
            </div>
          </Card>
          <Card className="p-4 col-span-2">
            <h2 className="font-medium mb-2">AI Daily Summary</h2>
            <AISummary context={'4 tasks moved to In Progress. Response time improved 12%. Two invoices uploaded. Standup at 10:00 AM.'} />
          </Card>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <Card className="p-4 lg:col-span-2">
            <h2 className="font-medium mb-2">Chat Preview</h2>
            <div className="space-y-2 text-sm">
              {chatThreads.map((m) => (
                <div key={m.id} className="flex items-start gap-2">
                  <div className="h-7 w-7 rounded-full bg-primary/15 grid place-items-center text-primary text-xs font-semibold">
                    {m.from[0]}
                  </div>
                  <div>
                    <div className="font-medium">{m.from}</div>
                    <div className="opacity-80">{m.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-4">
            <h2 className="font-medium mb-2">Pipeline</h2>
            <ol className="relative border-s ps-4 text-sm">
              {['Lead','In Progress','Completed','Approved'].map((stage, i) => (
                <li key={stage} className="mb-4 ms-2">
                  <span className={`absolute -start-2 top-1 h-3 w-3 rounded-full ${i < 2 ? 'bg-primary' : 'bg-secondary'}`}></span>
                  <div className="font-medium">{stage}</div>
                  <div className="text-xs opacity-60">{i < 2 ? 'Active' : 'Pending'}</div>
                </li>
              ))}
            </ol>
          </Card>
        </section>
      </div>
    </div>
  )
}
