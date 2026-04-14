import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductLayout from "../components/ProductCards/ProductLayout";

const BASE_URL = import.meta.env.VITE_BASE_URL;
const IMAGE_URL = import.meta.env.VITE_IMG_URL;

const CategoryPage = () => {
  const { categoryKey } = useParams();

  const [subCategories, setSubCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [activeSub, setActiveSub] = useState("");
  console.log(subCategories, "subcategoy");
  // 🔥 1. Load SubCategories
  useEffect(() => {
    fetch(`${BASE_URL}/subcategories/category/${categoryKey}`)
      .then((res) => res.json())
      .then((data) => {
        setSubCategories(data);

        // first subcategory auto select
        if (data.length > 0) {
          setActiveSub(data[0].subCategoryKey);
        }
      });
  }, [categoryKey]);

  // 🔥 2. Load Products (based on subcategory)
  useEffect(() => {
    if (!activeSub) return ;

    fetch(`${BASE_URL}/products/subcategory/${activeSub}`)
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((item) => ({
          id: item.id,
          name: item.name,
          weight: item.weight,
          price: item.price,
          oldPrice: item.oldPrice,
          discount: item.oldPrice
            ? Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100)
            : 0,
          image: `${IMAGE_URL}/${item.images?.[0]}`,
          time: "10 min",
        }));

        setProducts(formatted);
      });
  }, [activeSub]);

  // 🔥 Sidebar categories format
  const formattedCategories = subCategories.map((item) => ({
    id: item.id,
    name: item.name,
    image: `${IMAGE_URL}/${item.imageUrl}`,
    key: item.subCategoryKey,
  }));

  return (
    <Box sx={{ marginTop: "5.4rem" }}>
      <ProductLayout
        title="Products"
        categories={formattedCategories}
        products={products}
        onCategoryClick={(key) => setActiveSub(key)}
      />
    </Box>
  );
};

export default CategoryPage;
