import "./App.css";
import { Route, Routes } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import Home from "./pages/Home";
// import ProductPage from "./pages/ProductPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import SearchPage from "./pages/SearchPage";
import CategoryPage from "./pages/CategoryPage";
import CartPage from "./pages/CartPage";

function App() {
  return (
    <>
      <MainLayout>
        {/* <Home/>
        <ProductCard/> */}
        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path="/products" element={<ProductPage />} /> */}
          <Route path="/category/:categoryKey" element={<CategoryPage />} />

          {/* Search */}
          <Route path="/search" element={<SearchPage />} />
          <Route path="/products/:id" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="*" element={<h1>Page Not Found</h1>} />
        </Routes>
      </MainLayout>
    </>
  );
}

export default App;
