import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import AddTransactionPage from './pages/AddTransactionPage'
import AnalyticsPage from './pages/AnalyticsPage'
import DashboardPage from './pages/DashboardPage'
import NotFoundPage from './pages/NotFoundPage'
import TransactionDetailsPage from './pages/TransactionDetailsPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<DashboardPage />} />
        <Route path="add" element={<AddTransactionPage />} />
        <Route path="transaction/:id" element={<TransactionDetailsPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
