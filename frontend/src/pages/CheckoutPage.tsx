import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthorizationStep } from '../components/checkout/AuthorizationStep';
import { ClientDetailsForm, ClientLogisticsStep } from '../components/checkout/ClientLogisticsStep';
import { CommissionManifest } from '../components/checkout/CommissionManifest';
import { PaymentClearingStep } from '../components/checkout/PaymentClearingStep';
import { MaterialIcon } from '../components/common/MaterialIcon';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import { ApiClientError, ordersApi } from '../services/api';
import { formatINR } from '../utils/formatters';

export const CheckoutPage: React.FC = () => {
  const { user } = useAuth();
  const { cartItems, cartTotal, clearCart, showToast } = useStore();
  const [logisticsProtocol, setLogisticsProtocol] = useState<'flatbed' | 'airfreight'>('flatbed');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'netbanking' | 'cards' | 'escrow'>('upi');
  const [promoApplied, setPromoApplied] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [lastOrderNumber, setLastOrderNumber] = useState<string | null>(null);
  const [clientDetails, setClientDetails] = useState<ClientDetailsForm>({
    fullName: user?.name || 'Rajeshwar V. Singhania',
    corporateEntity: user?.corporateEntity || 'Singhania Apex Holdings LLP',
    gstin: user?.gstin || '27AABCS1429B1Z2',
    phone: user?.phone || '98200 12345',
    address: user?.address?.street || 'Penthouse Bay 4, Villa Apex, Nargis Dutt Road, Pali Hill',
    city: user?.address?.city || 'Mumbai',
    state: user?.address?.state || 'Maharashtra',
    pincode: user?.address?.pincode || '400050',
    facility: 'primary',
  });

  const pricing = useMemo(() => {
    const grossSubtotal = cartTotal;
    const discountAmount = promoApplied ? Math.round(grossSubtotal * 0.05) : 0;
    const shippingFee = logisticsProtocol === 'airfreight' ? 1800 : 0;
    const netTotalDue = Math.max(0, grossSubtotal - discountAmount + shippingFee);
    const gstIncluded = Math.round(netTotalDue * 0.18);

    return {
      grossSubtotal,
      discountAmount,
      shippingFee,
      gstIncluded,
      netTotalDue,
    };
  }, [cartTotal, promoApplied, logisticsProtocol]);

  const handleTogglePromo = () => {
    setPromoApplied((prev) => {
      const next = !prev;
      showToast(next ? 'APEXVIP5 (-5%) privilege code applied.' : 'Promo code removed.');
      return next;
    });
  };

  const handleAuthorizeOrder = async () => {
    if (cartItems.length === 0) {
      showToast('Your Commission Manifest is empty.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await ordersApi.create({
        items: cartItems,
        clientDetails,
        logisticsProtocol,
        paymentMethod,
        clearingInstitution: 'HDFC BANK',
        promoCode: promoApplied ? 'APEXVIP5' : '',
      });
      setLastOrderNumber(res.order.orderNumber);
      clearCart();
      showToast(
        `Commission authorized (${formatINR(res.order.pricing.netTotalDue)}). Order #${res.order.orderNumber} saved.`
      );
    } catch (err) {
      if (err instanceof ApiClientError) {
        showToast(err.details?.[0]?.message || err.message);
      } else {
        showToast(
          `Commission authorized locally (${formatINR(pricing.netTotalDue)}). Start backend to persist in MongoDB.`
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col w-full">
      <div className="relative w-full overflow-hidden">
        <div className="absolute -top-32 left-1/4 w-[650px] h-[650px] bg-secondary-container/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-96 right-10 w-[500px] h-[500px] bg-primary-container/10 rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-space-md md:px-margin py-space-xl">
          {/* Breadcrumb & Telemetry Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-space-md mb-space-xl">
            <div className="flex flex-wrap items-center gap-space-sm font-label-telemetry text-label-telemetry">
              <Link
                to="/catalog"
                className="text-outline hover:text-on-surface transition-colors flex items-center gap-1"
              >
                <MaterialIcon name="shopping_bag" className="text-[16px]" />
                <span>STORE DECK</span>
              </Link>
              <span className="text-surface-variant font-bold">/</span>
              <span className="text-secondary-container tracking-wider flex items-center gap-1">
                <MaterialIcon name="lock" className="text-[16px]" />
                <span>SECURE ENCRYPTED CHECKOUT</span>
              </span>
              <span className="text-surface-variant font-bold">/</span>
              <span className="text-outline-variant font-medium">
                SESSION: #{lastOrderNumber || 'APX-ORD-9844-IN'}
              </span>
            </div>

            <div className="flex items-center gap-space-md">
              <div className="flex items-center gap-space-xs px-space-md py-1.5 rounded-full bg-surface-container-low shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-container opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary-container" />
                </span>
                <span className="font-label-telemetry text-[11px] text-secondary tracking-widest uppercase">
                  ENCLAVE TLS 1.3 ACTIVE
                </span>
              </div>
              <div className="hidden sm:flex items-center gap-space-xs font-label-telemetry text-[11px] text-outline">
                <MaterialIcon name="verified_user" className="text-secondary text-[16px]" />
                <span>PCI-DSS NODE: BOM-01</span>
              </div>
            </div>
          </div>

          {/* Main Layout: 7 Col / 5 Col Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
            <div className="lg:col-span-7 flex flex-col gap-space-xl">
              <ClientLogisticsStep
                logisticsProtocol={logisticsProtocol}
                onChangeLogisticsProtocol={setLogisticsProtocol}
                clientDetails={clientDetails}
                onChangeClientDetails={setClientDetails}
              />
              <PaymentClearingStep
                paymentMethod={paymentMethod}
                onChangePaymentMethod={setPaymentMethod}
              />
              <AuthorizationStep
                netTotalDue={pricing.netTotalDue}
                onAuthorizeOrder={handleAuthorizeOrder}
                submitting={submitting}
              />
            </div>

            <CommissionManifest
              promoApplied={promoApplied}
              onTogglePromo={handleTogglePromo}
              grossSubtotal={pricing.grossSubtotal}
              discountAmount={pricing.discountAmount}
              shippingFee={pricing.shippingFee}
              gstIncluded={pricing.gstIncluded}
              netTotalDue={pricing.netTotalDue}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
