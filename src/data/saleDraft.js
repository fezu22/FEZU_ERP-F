export function prepareSaleDraft(draft) {
  return {
    ...draft,
    items: (draft?.items || []).map((item, index) => ({
      ...item,
      id: item.id || item.lineId || `draft-item-${index + 1}`,
    })),
  }
}

// Drafts saved before total-amount rows carried bulkItem would still be matched to stock.
export const markBulkSuits = (draft) => draft && {
  ...draft,
  items: (draft.items || []).map((item) => !item.isReturn && !item.returnQuantity && item.productType !== 'tan' && String(item.name || '').trim().toLowerCase() === 'suits'
    ? { ...item, bulkItem: true, productId: undefined, code: '', articleNumber: '', configuredSalePrice: undefined, availableQuantity: undefined, stockUnavailable: false, stockPriceChanged: false }
    : item),
}
