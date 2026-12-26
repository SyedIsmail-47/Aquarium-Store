import { BrowserRouter, Route, Routes } from "react-router-dom";
import { OrderProvider } from "./context/OrderContext";
import { Layout } from "./components/Layout";
import { CatalogPage } from "./pages/CatalogPage";
import { CarePage } from "./pages/CarePage";
import { CreditsPage } from "./pages/CreditsPage";
import { HomePage } from "./pages/HomePage";
import { ProductPage } from "./pages/ProductPage";
import { Link } from "react-router-dom";

function Missing() {
  return (
    <div className="wrap page-miss">
      <h1>That page is not in the shop</h1>
      <Link to="/">Back to Haram Aquatics</Link>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <OrderProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="products" element={<CatalogPage all />} />
            <Route path="c/:categoryId" element={<CatalogPage />} />
            <Route path="p/:slug" element={<ProductPage />} />
            <Route path="care" element={<CarePage />} />
            <Route path="credits" element={<CreditsPage />} />
            <Route path="*" element={<Missing />} />
          </Route>
        </Routes>
      </OrderProvider>
    </BrowserRouter>
  );
}
