import React from 'react';
import { getSuggestedProducts } from '@/features/checkout/apis/suggested-products.service';
import { getCart } from '@/features/cart/apis/cart-service';
import CartSummaryContainer from '@/features/cart/components/cart-summary-container';
import { cartSubtotal } from '@/shared/lib/utils/price';
import { SuggestedProductsSlider } from '@/features/checkout/components/suggested-products-slider';
import { CheckoutProvider } from '@/features/checkout/context/checkout-context';

interface MainLayoutProps {
  children: React.ReactNode;
}

export default async function CheckoutLayout({
  children,
}: MainLayoutProps) {
  // Parallel data fetching
  const [products, cartResult] = await Promise.all([
    getSuggestedProducts(8),
    getCart(),
  ]);
  // Server cart subtotal (signed-in customers). Guests get their cart from
  // localStorage inside CartSummaryContainer, so the summary matches whichever
  // cart the page is actually showing.
  const subtotal =
    cartResult.status && cartResult.payload?.cartItems
      ? cartSubtotal(cartResult.payload.cartItems)
      : 0;

  return (
    <main className="py-6 sm:py-10 lg:py-13 px-4 sm:px-8 md:px-12 lg:px-20">
      {/* Checkout State Provider wraps both steps and summary */}
      <CheckoutProvider>
        {/* Main grid: checkout steps (left) + order summary (right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-x-10">
          <div className="col-span-1 lg:col-span-8 w-full">
            {children}
          </div>
          {/* Main Content (here CheckoutScreen or CartScreen is rendered) */}

          {/* Order Summary */}
          <div className="col-span-1 lg:col-span-4 w-full">
            <div className="lg:sticky lg:top-24">
              <CartSummaryContainer serverSubtotal={subtotal} />
            </div>
          </div>
        </div>
      </CheckoutProvider>

      {/* Order May Like (Products) */}
      <div className="mt-12 w-full">
        <SuggestedProductsSlider products={products} />
      </div>
    </main>
  );
}
