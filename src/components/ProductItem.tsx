import { Product } from "../type/type";
type Props = {
  product: Product;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onSetStatus: (id: number) => void;
};

function ProductItem({ product, onToggle, onDelete, onSetStatus }: Props) {
  return (
    <div className="product-item">
        <div>{product.name}</div>
        <div>{product.price}đ</div>
        <div>{product.status}</div>
        <div className="actions">
        <button className='changStatus' onClick={() => onSetStatus(product.id)}>Đánh dấu</button>
        <button className="delete" onClick={() => onDelete(product.id)}>Xóa</button>
      </div>
    </div>
  );
}

export default ProductItem;
