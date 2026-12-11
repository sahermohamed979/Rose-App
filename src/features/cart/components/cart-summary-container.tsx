'use client';

import { useSession } from 'next-auth/react';
import OrderSummary from '@/shared/components/order-summary';
import { useLocalCart } from '../hooks/cart-local-hook';
import { cartSubtotal, roundPrice } from '@/shared/lib/utils/price';

/**
 * Renders the order summary for whichever cart the page is showing:
 * the server cart for signed-in customers, the localStorage cart for guests.
 */
export default function CartSummaryContainer({
  serverSubtotal,
}: {
  serverSubtotal: number;
}) {
  const { status } = useSession();
  const isGuest = status === 'unauthenticated';
  const { data } = useLocalCart(isGuest);

  const localSubtotal = cartSubtotal(data?.cartItems);
  const subtotal = isGuest ? localSubtotal : serverSubtotal;

  return <OrderSummary subtotal={roundPrice(subtotal)} />;
}
