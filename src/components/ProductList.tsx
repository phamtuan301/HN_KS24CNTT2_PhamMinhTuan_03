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
    <div className="table-container">
      <table className="product-table">
        <thead>
          <tr>
            <th>Tên sản phẩm</th>
            <th>Giá</th>
            <th>Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {products.length > 0 ? (
            products.map((product) => (
              <ProductItem
                key={product.id}
                product={product}
                onToggle={onToggle}
                onDelete={onDelete}
                onSetStatus={onSetStatus}
              />
            ))
          ) : (
            <tr>
              <td colSpan={4} className="empty-row">
                Không có sản phẩm nào
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

}
export default ProductList;
