import "./App.css";
import { Route, Routes } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import Home from "./pages/Home";
import ProductPage from "./pages/ProductPage";
import ProductDetailPage from "./pages/ProductDetailPage";

function App() {
  return (
    <>
      <MainLayout>
        {/* <Home/>
        <ProductCard/> */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductPage />} />
          {/* <Route path="/products/:id" element={<ProductDetail />} /> */}
          <Route path="/productsdetail" element={<ProductDetailPage />} />
        </Routes>
       

      </MainLayout>
    </>
  );
}

export default App;
