import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ProductPage from './pages/ProductPage'
import LiveStockBoardPage from './pages/LiveStockBoardPage'

export default function App() {
  return <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/products/:productSlug" element={<ProductPage />} />
    <Route path="/live-stock-board" element={<LiveStockBoardPage />} />
    <Route path="*" element={<HomePage />} />
  </Routes>
}
