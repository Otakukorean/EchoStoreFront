"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useCart } from "@/lib/features/cart/hooks/use-cart";
import { useCreateOrder } from "@/lib/features/orders/hooks/use-create-order";
import { OrderSummary } from "@/lib/features/orders/components/OrderSummary";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ApiError } from "@/lib/api/error.types";

interface CheckoutForm {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
}

interface FormErrors {
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  shippingAddress?: string;
}

export default function CheckoutPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const { items, cartTotal } = useCart();
  const mutation = useCreateOrder(slug);

  const [form, setForm] = useState<CheckoutForm>({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    shippingAddress: "",
  });

  const [fieldErrors, setFieldErrors] = useState<FormErrors>({});

  // Redirect to store home if cart is empty
  useEffect(() => {
    if (items.length === 0) {
      router.replace(`/store/${slug}`);
    }
  }, [items.length, router, slug]);

  function validate(): boolean {
    const errors: FormErrors = {};
    if (!form.customerName.trim()) {
      errors.customerName = "Name is required.";
    }
    if (!form.customerEmail.trim()) {
      errors.customerEmail = "Email is required.";
    }
    if (!form.customerPhone.trim()) {
      errors.customerPhone = "Phone is required.";
    }
    if (!form.shippingAddress.trim()) {
      errors.shippingAddress = "Shipping address is required.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (fieldErrors[name as keyof FormErrors]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    mutation.mutate({
      createOrderDto: {
        customerName: form.customerName.trim(),
        customerEmail: form.customerEmail.trim(),
        customerPhone: form.customerPhone.trim(),
        shippingAddress: form.shippingAddress.trim(),
        items: items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
        })),
      },
    });
  }

  // Extract inline API error title from mutation error
  const apiErrorTitle =
    mutation.error &&
    (
      (mutation.error as unknown as { response?: { data?: ApiError } })
        ?.response?.data as ApiError | undefined
    )?.title;

  // Don't render the form if cart is empty (redirect is in progress)
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto py-6 sm:py-8 px-4">
      <h1 className="text-2xl font-bold mb-6 sm:mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {/* Checkout Form */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Your Details</h2>
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="customerName"
                className="block text-sm font-medium mb-1"
              >
                Full Name
              </label>
              <Input
                id="customerName"
                name="customerName"
                type="text"
                autoComplete="name"
                value={form.customerName}
                onChange={handleChange}
                placeholder="Jane Doe"
                aria-describedby={
                  fieldErrors.customerName ? "customerName-error" : undefined
                }
                aria-invalid={!!fieldErrors.customerName}
              />
              {fieldErrors.customerName && (
                <p
                  id="customerName-error"
                  className="mt-1 text-sm text-destructive"
                >
                  {fieldErrors.customerName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="customerEmail"
                className="block text-sm font-medium mb-1"
              >
                Email Address
              </label>
              <Input
                id="customerEmail"
                name="customerEmail"
                type="email"
                autoComplete="email"
                value={form.customerEmail}
                onChange={handleChange}
                placeholder="jane@example.com"
                aria-describedby={
                  fieldErrors.customerEmail ? "customerEmail-error" : undefined
                }
                aria-invalid={!!fieldErrors.customerEmail}
              />
              {fieldErrors.customerEmail && (
                <p
                  id="customerEmail-error"
                  className="mt-1 text-sm text-destructive"
                >
                  {fieldErrors.customerEmail}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="customerPhone"
                className="block text-sm font-medium mb-1"
              >
                Phone Number
              </label>
              <Input
                id="customerPhone"
                name="customerPhone"
                type="tel"
                autoComplete="tel"
                value={form.customerPhone}
                onChange={handleChange}
                placeholder="+1 555 000 0000"
                aria-describedby={
                  fieldErrors.customerPhone ? "customerPhone-error" : undefined
                }
                aria-invalid={!!fieldErrors.customerPhone}
              />
              {fieldErrors.customerPhone && (
                <p
                  id="customerPhone-error"
                  className="mt-1 text-sm text-destructive"
                >
                  {fieldErrors.customerPhone}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="shippingAddress"
                className="block text-sm font-medium mb-1"
              >
                Shipping Address
              </label>
              <Input
                id="shippingAddress"
                name="shippingAddress"
                type="text"
                autoComplete="street-address"
                value={form.shippingAddress}
                onChange={handleChange}
                placeholder="123 Main St, City, State, ZIP"
                aria-describedby={
                  fieldErrors.shippingAddress
                    ? "shippingAddress-error"
                    : undefined
                }
                aria-invalid={!!fieldErrors.shippingAddress}
              />
              {fieldErrors.shippingAddress && (
                <p
                  id="shippingAddress-error"
                  className="mt-1 text-sm text-destructive"
                >
                  {fieldErrors.shippingAddress}
                </p>
              )}
            </div>

            {/* Inline API error */}
            {apiErrorTitle && (
              <p className="text-sm text-destructive" role="alert">
                {apiErrorTitle}
              </p>
            )}

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={mutation.isPending}
            >
              {mutation.isPending ? "Placing Order…" : "Place Order"}
            </Button>
          </form>
        </div>

        {/* Order Summary */}
        <div>
          <OrderSummary items={items} cartTotal={cartTotal} />
        </div>
      </div>
    </div>
  );
}
