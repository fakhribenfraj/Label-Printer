export interface PickListItem {
  name: string;
  options: string;
  pricePerUnit: string | number;
  total: number;
  prepared: number;
  unprepared: number;
}

interface CartItemLike {
  quantity: number;
  name: string;
  options: string;
  pricePerUnit: string | number;
}

interface OrderLike {
  cartItems: CartItemLike[] | null;
  prepared: boolean | null;
  status: string | null;
}

/**
 * Groups cart items by product name + selected options across all uploaded orders,
 * summing quantities and splitting each combo into prepared / unprepared counts.
 *
 * Only orders with status "uploaded" are included. Prepared orders are included
 * (their quantities count toward the prepared bucket); unprepared orders count
 * toward the unprepared bucket.
 */
export function buildPickList(orders: OrderLike[]): PickListItem[] {
  const map = new Map<string, PickListItem>();

  for (const order of orders) {
    if (order.status !== "uploaded") continue;
    const isPrepared = !!order.prepared;

    for (const item of order.cartItems || []) {
      if (!item || !item.name) continue;

      const key = `${item.name}|${item.options}`;
      const existing = map.get(key);

      if (existing) {
        existing.total += item.quantity;
        if (isPrepared) {
          existing.prepared += item.quantity;
        } else {
          existing.unprepared += item.quantity;
        }
      } else {
        map.set(key, {
          name: item.name,
          options: item.options,
          pricePerUnit: item.pricePerUnit,
          total: item.quantity,
          prepared: isPrepared ? item.quantity : 0,
          unprepared: isPrepared ? 0 : item.quantity,
        });
      }
    }
  }

  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
}
