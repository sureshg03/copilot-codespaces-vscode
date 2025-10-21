import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-[color:var(--foreground)]">
          Client Portal Scaffold
        </h1>
        <p className="mt-2 text-muted-foreground">
          Design system and layout will be added next.
        </p>
        <div className="mt-6 rounded-2xl border bg-white shadow-card dark:bg-neutral-900">
          <div className="p-6">
            <div className="flex items-center justify-between">
              <span className="font-medium">Status</span>
              <span className="text-sm text-muted-foreground">Static demo</span>
            </div>
            <div className="relative mt-4 h-2 w-full overflow-hidden rounded-full bg-secondary">
              <div className="absolute left-0 top-0 h-2 w-1/3 bg-primary animate-progress" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
