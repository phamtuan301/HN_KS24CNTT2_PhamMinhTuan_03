import { Product } from "../type/type";
type Props = {
  product: Product;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onSetStatus: (id: number) => void;
};

function ProductItem({ product, onToggle, onDelete, onSetStatus }: ItemProps) {
  return (
    <tr>
      <td>{product.name}</td>
      <td>{product.price.toLocaleString()} đ</td>
      <td>{product.status}</td>
      <td className="actions">
        <button className="changStatus" onClick={() => onSetStatus(product.id)}>
          Đánh dấu
        </button>
        <button className="delete" onClick={() => onDelete(product.id)}>
          Xóa
        </button>
      </td>
    </tr>
  );
}

export default ProductItem;
