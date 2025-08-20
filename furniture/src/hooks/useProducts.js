import { useReducer, useEffect, useCallback } from "react";
import axios from "axios";

// --- Products Hook ---
const initialProductsState = {
  products: [],
  loading: true,
  error: null,
};

function productsReducer(state, action) {
  switch (action.type) {
    case "FETCH_PRODUCTS_START":
      return { ...state, loading: true, error: null };
    case "FETCH_PRODUCTS_SUCCESS":
      return { ...state, loading: false, products: action.payload };
    case "FETCH_PRODUCTS_FAILURE":
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}

// Thunk-like async action
const fetchProductsThunk = async (dispatch) => {
  dispatch({ type: "FETCH_PRODUCTS_START" });
  try {
    const response = await axios.get("http://localhost:4000/products");
    dispatch({ type: "FETCH_PRODUCTS_SUCCESS", payload: response.data });
  } catch (error) {
    dispatch({ type: "FETCH_PRODUCTS_FAILURE", payload: "Failed to load products" });
  }
};

export const useProducts = () => {
  const [state, dispatch] = useReducer(productsReducer, initialProductsState);

  useEffect(() => {
    fetchProductsThunk(dispatch);
  }, []);

  return { products: state.products, loading: state.loading, error: state.error };
};

// --- Categories Hook ---
const initialCategoriesState = {
  categories: [],
  loading: true,
  error: null,
};

function categoriesReducer(state, action) {
  switch (action.type) {
    case "FETCH_CATEGORIES_START":
      return { ...state, loading: true, error: null };
    case "FETCH_CATEGORIES_SUCCESS":
      return { ...state, loading: false, categories: action.payload };
    case "FETCH_CATEGORIES_FAILURE":
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}

const fetchCategoriesThunk = async (dispatch) => {
  dispatch({ type: "FETCH_CATEGORIES_START" });
  try {
    const response = await axios.get("http://localhost:4000/categories");
    dispatch({ type: "FETCH_CATEGORIES_SUCCESS", payload: response.data });
  } catch (error) {
    dispatch({ type: "FETCH_CATEGORIES_FAILURE", payload: "Failed to load categories" });
  }
};

export const useCategories = () => {
  const [state, dispatch] = useReducer(categoriesReducer, initialCategoriesState);

  useEffect(() => {
    fetchCategoriesThunk(dispatch);
  }, []);

  return { categories: state.categories, loading: state.loading, error: state.error };
};
