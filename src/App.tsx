import { TransActionListView } from "./containers/TransactionListView"
import { TransferView } from "./containers/TransferView"

function App() {
  return (
    <main className="flex min-h-screen items-start justify-center bg-slate-50 p-4 sm:py-12">
      <TransActionListView/>
      <TransferView/>
    </main>
  )
}

export default App
