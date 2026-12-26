import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ShoppingBag } from 'lucide-react';
import { CartSummary } from '../components/CartSummary';
import { useCart } from '../context/CartContext';
import { PAKISTAN_PROVINCES } from '../data/products';
import type { CustomerDetails } from '../types/store';
import { generateOrderNumber, saveLastOrder } from '../utils/cartUtils';
import { formatPaisa } from '../utils/priceCalculations';

type FormErrors = Partial<Record<keyof CustomerDetails, string>>;

const INITIAL_FORM: CustomerDetails = {
  fullName: '',
  phone: '',
  province: '',
  city: '',
  address: '',
  email: '',
  postalCode: '',
};

function validateForm(values: CustomerDetails): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  const digitsOnly = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.';
  } else if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid phone number (10 to 15 digits).';
  }

  if (!values.province.trim()) {
    errors.province = 'Please select your province or territory.';
  }

  if (!values.city.trim()) {
    errors.city = 'Please enter your city.';
  }

  if (!values.address.trim()) {
    errors.address = 'Please enter your complete delivery address.';
  } else if (values.address.trim().length < 8) {
    errors.address = 'Please include house/street details for delivery.';
  }

  if (values.email.trim()) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
  }

  return errors;
}

export function CheckoutPage() {
  const { items, pricing, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState<CustomerDetails>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});

  const updateField = (field: keyof CustomerDetails, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (items.length === 0) return;

    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const orderRecord = {
      orderNumber: generateOrderNumber(),
      placedAt: new Date().toISOString(),
      customer: {
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        province: form.province.trim(),
        city: form.city.trim(),
        address: form.address.trim(),
        email: form.email.trim(),
        postalCode: form.postalCode.trim(),
      },
      items,
      pricing,
    };

    saveLastOrder(orderRecord);
    clearCart();
    navigate('/order-confirmation', { state: { order: orderRecord } });
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <ShoppingBag className="mx-auto h-11 w-11 text-champagne" aria-hidden="true" />
        <h1 className="mt-4 font-serif text-4xl font-semibold text-espresso">
          Your cart is empty
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-taupe">
          Please add at least one product to your shopping cart before proceeding to checkout.
        </p>
        <Link
          to="/shop"
          className="mt-7 inline-flex h-12 items-center justify-center rounded-md bg-champagne px-7 text-sm font-medium text-white transition-colors hover:bg-champagne-dark"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-hairline pb-6">
        <nav aria-label="Breadcrumb" className="text-xs text-taupe">
          <Link to="/" className="hover:text-espresso">
            Home
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <Link to="/cart" className="hover:text-espresso">
            Cart
          </Link>
          <span className="mx-2" aria-hidden="true">
            /
          </span>
          <span className="text-espresso">Checkout</span>
        </nav>
        <h1 className="mt-3 font-serif text-[clamp(2.1rem,3.6vw,3rem)] font-semibold text-espresso">
          Checkout
        </h1>
      </div>

      {/* Honest Frontend Demonstration Notice */}
      <div className="mt-6 flex items-start gap-3 rounded-lg border border-champagne/40 bg-beige/60 px-4 py-3.5 text-sm text-espresso">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-champagne-dark" aria-hidden="true" />
        <p className="leading-relaxed">
          This storefront uses a simulated frontend checkout flow for demonstration. No real payment
          is processed and no order is transmitted to a server.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left: Customer Delivery Form */}
        <div className="rounded-lg border border-hairline bg-surface p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-serif text-2xl font-semibold text-espresso">Delivery Details</h2>
          <p className="mt-1 text-xs text-taupe">Fields marked with * are required.</p>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Full Name */}
            <div className="sm:col-span-2">
              <label htmlFor="fullName" className="block text-xs font-medium text-espresso">
                Customer Full Name *
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                autoComplete="name"
                value={form.fullName}
                onChange={(event) => updateField('fullName', event.target.value)}
                aria-invalid={Boolean(errors.fullName)}
                className={`mt-1.5 h-11 w-full rounded-md border bg-ivory/40 px-3.5 text-sm text-espresso placeholder:text-taupe/60 focus:border-champagne focus:outline-none ${
                  errors.fullName ? 'border-red-700' : 'border-hairline'
                }`}
                placeholder="Enter your full name"
              />
              {errors.fullName && (
                <p role="alert" className="mt-1 text-xs text-red-700">
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Phone Number */}
            <div>
              <label htmlFor="phone" className="block text-xs font-medium text-espresso">
                Phone Number *
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                value={form.phone}
                onChange={(event) => updateField('phone', event.target.value)}
                aria-invalid={Boolean(errors.phone)}
                className={`mt-1.5 h-11 w-full rounded-md border bg-ivory/40 px-3.5 text-sm text-espresso placeholder:text-taupe/60 focus:border-champagne focus:outline-none ${
                  errors.phone ? 'border-red-700' : 'border-hairline'
                }`}
                placeholder="e.g. 03XX-XXXXXXX"
              />
              {errors.phone && (
                <p role="alert" className="mt-1 text-xs text-red-700">
                  {errors.phone}
                </p>
              )}
            </div>

            {/* Optional Email */}
            <div>
              <label htmlFor="email" className="block text-xs font-medium text-espresso">
                Email Address <span className="font-normal text-taupe">(Optional)</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(event) => updateField('email', event.target.value)}
                aria-invalid={Boolean(errors.email)}
                className={`mt-1.5 h-11 w-full rounded-md border bg-ivory/40 px-3.5 text-sm text-espresso placeholder:text-taupe/60 focus:border-champagne focus:outline-none ${
                  errors.email ? 'border-red-700' : 'border-hairline'
                }`}
                placeholder="you@example.com"
              />
              {errors.email && (
                <p role="alert" className="mt-1 text-xs text-red-700">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Province */}
            <div>
              <label htmlFor="province" className="block text-xs font-medium text-espresso">
                Province *
              </label>
              <select
                id="province"
                name="province"
                required
                value={form.province}
                onChange={(event) => updateField('province', event.target.value)}
                aria-invalid={Boolean(errors.province)}
                className={`mt-1.5 h-11 w-full rounded-md border bg-ivory/40 px-3.5 text-sm text-espresso focus:border-champagne focus:outline-none ${
                  errors.province ? 'border-red-700' : 'border-hairline'
                }`}
              >
                <option value="">Select province or territory</option>
                {PAKISTAN_PROVINCES.map((province) => (
                  <option key={province} value={province}>
                    {province}
                  </option>
                ))}
              </select>
              {errors.province && (
                <p role="alert" className="mt-1 text-xs text-red-700">
                  {errors.province}
                </p>
              )}
            </div>

            {/* City */}
            <div>
              <label htmlFor="city" className="block text-xs font-medium text-espresso">
                City *
              </label>
              <input
                id="city"
                name="city"
                type="text"
                required
                autoComplete="address-level2"
                value={form.city}
                onChange={(event) => updateField('city', event.target.value)}
                aria-invalid={Boolean(errors.city)}
                className={`mt-1.5 h-11 w-full rounded-md border bg-ivory/40 px-3.5 text-sm text-espresso placeholder:text-taupe/60 focus:border-champagne focus:outline-none ${
                  errors.city ? 'border-red-700' : 'border-hairline'
                }`}
                placeholder="Enter your city"
              />
              {errors.city && (
                <p role="alert" className="mt-1 text-xs text-red-700">
                  {errors.city}
                </p>
              )}
            </div>

            {/* Complete Delivery Address */}
            <div className="sm:col-span-2">
              <label htmlFor="address" className="block text-xs font-medium text-espresso">
                Complete Delivery Address *
              </label>
              <textarea
                id="address"
                name="address"
                required
                rows={3}
                autoComplete="street-address"
                value={form.address}
                onChange={(event) => updateField('address', event.target.value)}
                aria-invalid={Boolean(errors.address)}
                className={`mt-1.5 w-full rounded-md border bg-ivory/40 px-3.5 py-2.5 text-sm text-espresso placeholder:text-taupe/60 focus:border-champagne focus:outline-none ${
                  errors.address ? 'border-red-700' : 'border-hairline'
                }`}
                placeholder="House/Apartment number, street, block, sector, or landmark"
              />
              {errors.address && (
                <p role="alert" className="mt-1 text-xs text-red-700">
                  {errors.address}
                </p>
              )}
            </div>

            {/* Optional Postal Code */}
            <div>
              <label htmlFor="postalCode" className="block text-xs font-medium text-espresso">
                Postal Code <span className="font-normal text-taupe">(Optional)</span>
              </label>
              <input
                id="postalCode"
                name="postalCode"
                type="text"
                autoComplete="postal-code"
                value={form.postalCode}
                onChange={(event) => updateField('postalCode', event.target.value)}
                className="mt-1.5 h-11 w-full rounded-md border border-hairline bg-ivory/40 px-3.5 text-sm text-espresso placeholder:text-taupe/60 focus:border-champagne focus:outline-none"
                placeholder="e.g. 54000"
              />
            </div>
          </div>

          <div className="mt-8 border-t border-hairline pt-6">
            <Link
              to="/cart"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-taupe transition-colors hover:text-espresso"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Return to Shopping Cart</span>
            </Link>
          </div>
        </div>

        {/* Right: Order Items + Summary */}
        <div className="space-y-6 lg:sticky lg:top-32 lg:col-span-5">
          <div className="rounded-lg border border-hairline bg-surface p-6">
            <h2 className="font-serif text-xl font-semibold text-espresso">
              Selected Products ({pricing.itemCount})
            </h2>
            <ul className="mt-4 max-h-72 divide-y divide-hairline overflow-y-auto pr-1">
              {items.map((item) => (
                <li key={item.product.id} className="flex items-start justify-between gap-4 py-3 text-sm">
                  <div className="min-w-0">
                    <p className="font-medium text-espresso">{item.product.name}</p>
                    <p className="text-xs text-taupe tabular-nums">
                      Qty: {item.quantity} · {formatPaisa(item.unitPricePaisa)} each
                    </p>
                  </div>
                  <span className="shrink-0 font-medium text-espresso tabular-nums">
                    {formatPaisa(item.lineTotalPaisa)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <CartSummary
            pricing={pricing}
            note="Demonstration flow only: submitting this form generates a preview confirmation and clears the local shopping bag."
          >
            <button
              type="submit"
              className="inline-flex h-12 w-full items-center justify-center rounded-md bg-champagne px-6 text-sm font-medium text-white transition-colors hover:bg-champagne-dark focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Place Order
            </button>
          </CartSummary>
        </div>
      </form>
    </div>
  );
}
