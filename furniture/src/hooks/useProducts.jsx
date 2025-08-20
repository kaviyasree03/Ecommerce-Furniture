

// import { useState, useEffect } from 'react';

// // Fetch products from JSON server
// export const useProducts = () => {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const response = await fetch('http://localhost:4000/products');
//         if (!response.ok) throw new Error('Network response was not ok');
//         const data = await response.json();
//         setProducts(data);
//       } catch (err) {
//         setError('Failed to load products');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, []);

//   return { products, loading, error };
// };

// // Fetch categories from JSON server
// export const useCategories = () => {
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         const response = await fetch('http://localhost:4000/categories');
//         if (!response.ok) throw new Error('Network response was not ok');
//         const data = await response.json();
//         setCategories(data);
//       } catch (err) {
//         setError('Failed to load categories');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCategories();
//   }, []);

//   return { categories, loading, error };
// };
