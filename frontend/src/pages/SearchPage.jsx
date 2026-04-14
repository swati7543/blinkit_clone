import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import SearchResults from "../components/SearchResults/SearchResults";
import { Box, Typography } from "@mui/material";

const SearchPage = () => {
  const location = useLocation();

  // 👉 URL se query nikalna
  const query = new URLSearchParams(location.search).get("q");

  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (!query) return;
    

    fetch(`http://localhost:8080/api/products/search?q=${query}`)
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, [query]);

  return (
    <Box sx={{ mt: "6rem" }}>
      <Typography sx={{ fontWeight: 600, p: { xs: 2, sm: 2 } }}>
        {query && <h2>Showing results for "{query}"</h2>}
      </Typography>
      {query ? (
        <SearchResults products={products} />
      ) : (
        <Typography sx={{ p: { xs: 2, sm: 2 } }}>
          Search for products...
        </Typography>
      )}
    </Box>
  );
};

export default SearchPage;
