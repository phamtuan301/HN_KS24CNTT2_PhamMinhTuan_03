import { useState } from "react";
import { Product } from "../type/type";
type Props = {
  onAdd: (product: Product) => void;
};
function ProductForm({ onAdd }: Props) {
  const [text, setText] = useState("");
  const [price, setPrice] = useState(0);
  const [status, setStatus] = useState<'Còn hàng' | 'Hết hàng'>('Còn hàng');
   const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    const newProduct: Product = { id: Date.now(), name: text, price, status };
    onAdd(newProduct);
    setText("");
    setPrice(0);
    setStatus('Còn hàng');
};
  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Thêm sản phẩm"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <input type="number" placeholder="Giá(0d)" value={price} onChange={(e) => setPrice(Number(e.target.value))}/>
      <input type="checkbox" value={status} checked={status === 'Còn hàng'} onChange={(e) => setStatus(e.target.checked ? 'Còn hàng' : 'Hết hàng')}/><span>Còn hàng</span>
      <button className="add-button" type="submit">Thêm</button>
    </form>
  );
}

export default ProductForm;
