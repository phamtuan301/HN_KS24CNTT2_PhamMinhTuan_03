import { useState, useEffect } from "react";
import { Product} from "./type/type";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import "./App.css";

function App() {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const addProduct = (product: Product) => {
    const newProduct: Product = { ...product, id: Date.now() };
    setProducts([...products, newProduct]);
  }
  const toggleProduct = (id: number) => {
    setProducts(
      products.map((products) =>
        products.id === id ? { ...products, status: products.status === 'Còn hàng' ? 'Hết hàng' : 'Còn hàng' } : products
      )
    );
  };
const changeStatus = (id: number) => {
    setProducts(
      products.map((products) =>
        products.id === id ? { ...products, status: products.status === 'Còn hàng' ? 'Hết hàng' : 'Còn hàng' } : products
      )
    );
  }
  const deleteProduct = (id: number) => {
    setProducts(products.filter((products) => products.id !== id));
  };
  return (
    <>
     <h1>Quản lý sản phẩm</h1>
     <ProductForm onAdd={addProduct} />
      <ProductList products={products} onToggle={toggleProduct} onDelete={deleteProduct} onSetStatus={changeStatus} />
      
    </>
  )
}

export default App
