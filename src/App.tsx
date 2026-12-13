import { DashboardView } from "./containers/DashboardView"
import { NotificationProvider } from "./providers/NotificationProvider"

function App() {
  return (
    <main className="flex min-h-screen items-start justify-center bg-slate-50 p-4 sm:py-12">
      <NotificationProvider>
        <DashboardView/>
      </NotificationProvider>
    </main>
  )
}

export default App
