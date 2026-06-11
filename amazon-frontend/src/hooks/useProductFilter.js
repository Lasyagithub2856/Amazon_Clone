import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { listProducts } from "../actions/ProdcutActions";
import { prices } from "../data/priceRanges";

const useProductFilter = () => {
  const [range, setRange] = useState([0, 50000]);

  const dispatch = useDispatch();

  const productList = useSelector((state) => state.productList);
  const { loading, error, products } = productList;

  useEffect(() => {
    dispatch(listProducts());
  }, [dispatch]);

  const handleFilters = (filters) => {
    const data = prices;
    let array = [];

    for (let key in data) {
      if (data[key].id === parseInt(filters, 10)) {
        array = data[key].array;
      }
    }
    setRange(array);
  };

  const clearFilters = () => setRange([0, 50000]);

  const filterProducts = (predicate) =>
    products
      ? products.filter(
          (product) =>
            predicate(product) &&
            product.price <= range[1] &&
            product.price >= range[0]
        )
      : [];

  return {
    loading,
    error,
    products,
    range,
    handleFilters,
    clearFilters,
    filterProducts,
  };
};

export default useProductFilter;
