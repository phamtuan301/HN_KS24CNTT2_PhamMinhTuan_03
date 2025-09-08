import { Product} from "../type/type";
import ProductItem from "./ProductItem";
type Props = {
  products: Product[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onSetStatus: (id: number) => void;
};
function ProductList({ products, onToggle, onDelete, onSetStatus }: Props) {
  return (
    <table>
        <thead>
            <tr>
                <th>Tên sản phẩm</th>
                <th>Giá</th>
                <th>Trạng thái</th>
                <th>Hành động</th>
            </tr>
        </thead>
        <tbody>
            {products.map((product) => (
                <ProductItem key={product.id} product={product} onToggle={onToggle} onDelete={onDelete} onSetStatus={onSetStatus} />
            ))}
        </tbody>
    </table>
  );
}
export default ProductList;
