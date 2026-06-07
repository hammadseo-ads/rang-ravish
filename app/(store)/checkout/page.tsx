import {
  getSettings,
  shippingFeeNumber,
  freeShippingThreshold,
} from "@/lib/settings";
import CheckoutForm from "@/components/store/CheckoutForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "Checkout" };

export default async function CheckoutPage() {
  const settings = await getSettings();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold text-ink">Checkout</h1>
      <div className="mt-8">
        <CheckoutForm
          shippingFee={shippingFeeNumber(settings)}
          freeThreshold={freeShippingThreshold(settings)}
        />
      </div>
    </div>
  );
}
