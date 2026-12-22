export default function StockTable({ products = [], onEdit, onDelete }) {
  const isTan = (product) => product.isTan || product.productType === 'tan'
  return (
    <>
      <div className="w-full overflow-x-auto overflow-y-hidden rounded-2xl border border-[#e7e5e4] bg-white shadow-panel">
        <table className="w-full text-left text-xs sm:text-sm min-w-[900px]">
          <thead className="bg-[#fafaf9] border-b border-[#e7e5e4] text-[#78716c] uppercase text-[11px] font-bold tracking-wider">
            <tr>
              <th className="px-4 sm:px-6 py-3.5">Article name</th>
              <th className="px-4 sm:px-6 py-3.5">Supplier / batch</th>
              <th className="px-4 sm:px-6 py-3.5">On hand</th>
              <th className="px-4 sm:px-6 py-3.5">Reserved</th>
              <th className="px-4 sm:px-6 py-3.5">Available</th>
              <th className="px-4 sm:px-6 py-3.5">Defective / quarantine</th>
              <th className="px-4 sm:px-6 py-3.5">Cost per suit / Tan</th>
              <th className="px-4 sm:px-6 py-3.5">Sale price</th>
              {(onEdit || onDelete) && <th className="px-4 sm:px-6 py-3.5">Actions</th>}
            </tr>
          </thead>
          <tbody data-keyboard-list className="divide-y divide-[#f5f5f4]">
            {products.map((product) => (
              <tr key={product.id} data-keyboard-row tabIndex={0} className="hover:bg-[#fafaf9] transition-colors">
                <td className="px-4 sm:px-6 py-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#fff7ed] text-[#ea580c] grid place-items-center font-bold text-sm">
                      ✧
                    </span>
                    <div>
                      <strong className="block font-bold text-[#1c1917] text-sm sm:text-base">{isTan(product) ? product.name : product.article || product.code || '-'}</strong>
                      {isTan(product) ? <small className="text-[#78716c] text-xs font-medium">TAN · {product.tanType || 'Fabric type not set'} · {Number(product.metersPerTan) > 0 ? `${product.metersPerTan} meters / Tan` : 'Tan length not set'}</small> : <small className="text-[#78716c] text-xs font-medium">Brand Name: {product.name}{product.colour ? ` · ${product.colour}` : ''}</small>}
                    </div>
                  </div>
                </td>
                <td className="px-4 sm:px-6 py-4">
                  <div className="font-medium text-[#1c1917]">{product.supplier}</div>
                  <small className="text-[#78716c] text-xs block">{product.batch || product.batchFull}</small>
                </td>
                <td className="px-4 sm:px-6 py-4">{Number(product.stockQuantity || 0)}</td>
                <td className="px-4 sm:px-6 py-4">{Number(product.reservedQuantity || 0)}</td>
                <td className="px-4 sm:px-6 py-4">
                  <span className="px-2.5 py-1 rounded-md bg-[#ffedd5] text-[#9a3412] font-bold text-xs">
                    {product.available}
                  </span>
                </td>
                <td className="px-4 sm:px-6 py-4"><span className="px-2.5 py-1 rounded-md bg-red-50 text-red-700 font-bold text-xs">{product.defective || '0'}</span>{product.defectOnly && <small className="ml-2 text-[#78716c]">Defective only</small>}</td>
                <td className="px-4 sm:px-6 py-4">
                  <div className="font-semibold text-[#1c1917]">{isTan(product) ? (Number(product.metersPerTan) > 0 ? `Buy / Tan: Rs. ${Math.round(Number(product.averageCost || 0)).toLocaleString()}` : `Old saved buy amount: Rs. ${Math.round(Number(product.averageCost || 0)).toLocaleString()} / stock unit`) : product.cost}{isTan(product) ? <small className="block mt-1 text-xs font-medium text-[#57534e]">Buy price / meter: {product.buyPricePerMeter != null ? `Rs. ${Math.round(Number(product.buyPricePerMeter)).toLocaleString()}` : Number(product.metersPerTan) > 0 ? `Rs. ${(Number(product.averageCost || 0) / Number(product.metersPerTan)).toLocaleString()}` : 'Not recorded (Tan length missing)'}</small> : null}</div>
                </td>
                <td className="px-4 sm:px-6 py-4 font-semibold text-[#1c1917]">{isTan(product) ? (Number(product.metersPerTan) > 0 ? `Sale / Tan: Rs. ${Math.round(Number(product.salePrice || 0)).toLocaleString()}` : `Old saved sale amount: Rs. ${Math.round(Number(product.salePrice || 0)).toLocaleString()} / stock unit`) : `Rs. ${Math.round(Number(product.salePrice || 0)).toLocaleString()} / suit`}{isTan(product) ? <small className="block mt-1 text-xs font-medium text-[#57534e]">Sale price / meter: {product.salePricePerMeter != null ? `Rs. ${Math.round(Number(product.salePricePerMeter)).toLocaleString()}` : Number(product.metersPerTan) > 0 ? `Rs. ${(Number(product.salePrice || 0) / Number(product.metersPerTan)).toLocaleString()}` : 'Not recorded (Tan length missing)'}</small> : null}</td>
                {(onEdit || onDelete) && <td className="px-4 sm:px-6 py-4"><div className="flex gap-2">{onEdit && <button type="button" onClick={() => onEdit(product)} className="rounded-lg border border-[#ea580c] px-3 py-2 font-semibold text-[#ea580c] hover:bg-[#ffedd5]">Edit</button>}{onDelete && <button type="button" onClick={() => onDelete(product)} className="rounded-lg border border-red-200 px-3 py-2 font-semibold text-red-700 hover:bg-red-50">Delete</button>}</div></td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </>
  )
}
