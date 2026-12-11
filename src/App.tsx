import { BrowserRouter, Route, Routes } from "react-router-dom";
import { OrderProvider } from "./context/OrderContext";
import { Layout } from "./components/Layout";
import { CategoryPage } from "./pages/CategoryPage";
import { CreditsPage } from "./pages/CreditsPage";
import { HomePage } from "./pages/HomePage";
import { ProductPage } from "./pages/ProductPage";
import { Link } from "react-router-dom";

function Missing() {
  return (
    <div className="wrap page-miss">
      <h1>That page swam off</h1>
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
            <Route path="c/:categoryId" element={<CategoryPage />} />
            <Route path="p/:slug" element={<ProductPage />} />
            <Route path="credits" element={<CreditsPage />} />
            <Route path="*" element={<Missing />} />
          </Route>
        </Routes>
      </OrderProvider>
    </BrowserRouter>
  );
}
