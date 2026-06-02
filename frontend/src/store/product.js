import { create } from "zustand";
import axios from "axios";
import { data } from "react-router-dom";

export const useProductStore = create((set) => ({
  products: [],
  setProducts: (products) => set({ products }),

  createProduct: async (newProduct) => {
    try {
      const res = await axios.post("http://localhost:3000/products", newProduct, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      const pro = res.data;

      set((state) => ({ products: [...state.products, pro.data] }));

      return { success: true, message: "Created product successfully" };
    } catch (error) {
      console.error("Error creating product:", error);
      return { success: false, message: "Failed to create product" };
    }
  },
  fetchproduct: async () => {
    try {
      const res = await axios.get("http://localhost:3000/products");

      const pro = res.data.data.rows;

      set((state) => ({ products: [pro] }));

      return { success: true, message: "Created product successfully" };
    } catch (error) {
      console.error("Error creating product:", error);
      return { success: false, message: "Failed to create product" };
    }
  
  },
  deleteProduct: async (pid) => {
    try {
      const res = await axios.delete(`http://localhost:3000/products/${pid}`);
  
      set((state) => ({ products: state.products.filter((product) => product._id !== pid) }));
  
      return { success: true, message: res.data.message };
    } catch (error) {
      console.error("Error deleting product:", error);
      return { success: false, message: "Failed to delete product" };
    }
  }
  
}));
