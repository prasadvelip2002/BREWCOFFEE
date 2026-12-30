import React from "react";
import { useShop } from "@/context/ShopContext";
import brewBunchLogo from "@/assets/customer/brew-bunch-logo.jpg";
import {
  CheckCircle,
  Truck,
  MessageCircle,
  Printer,
  ShoppingBag,
  MapPin,
  Calendar,
  X,
  PackageCheck,
  Gift,
} from "lucide-react";

export function OrderSuccessModal() {
  const { activeOrder, setActiveOrder } = useShop();

  if (!activeOrder) return null;

  const handlePrint = () => {
    window.print();
  };

  const qualifiesForFreeDipBags =
    activeOrder.items
      .filter((i) => !i.weight.toLowerCase().includes("trial"))
      .reduce((acc, i) => acc + i.quantity, 0) >= 2;

  const whatsappMessage = encodeURIComponent(
    `Hello Brew and Bunch! I have placed an order.\n\nOrder Number: ${activeOrder.orderNumber}\nAmount: ₹${activeOrder.total} (${activeOrder.paymentMethod.toUpperCase()})\nItems:\n${activeOrder.items
      .map((i) => `• ${i.name} (${i.weight}, ${i.grind}) x ${i.quantity}`)
      .join("\n")}${
      qualifiesForFreeDipBags
        ? "\n• FREE Gift: Black Coffee Dip Bags (Worth ₹50)"
        : ""
    }\n\nDeliver to: ${activeOrder.shippingAddress.fullName}, ${activeOrder.shippingAddress.city} - ${activeOrder.shippingAddress.pincode}.\nPlease share dispatch updates!`
  );

  const whatsappUrl = `https://wa.me/919739691331?text=${whatsappMessage}`;

  const statusLower = activeOrder.status.toLowerCase();
  const activeStepIdx = statusLower.includes("delivered")
    ? 4
    : statusLower.includes("dispatched") || statusLower.includes("out for")
    ? 3
    : statusLower.includes("roasting")
    ? 2
    : 1;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-espresso/85 backdrop-blur-md transition-opacity"
        onClick={() => setActiveOrder(null)}
      />

      <div className="flex min-h-full items-center justify-center p-3 sm:p-6">
        <div
          id="printable-order-receipt"
          className="relative w-full max-w-2xl max-h-[92vh] flex flex-col transform overflow-hidden rounded-3xl bg-card text-left shadow-2xl transition-all border border-border"
        >
          {/* Header */}
          <div className="shrink-0 bg-espresso text-cream p-5 sm:p-6 text-center relative overflow-hidden">
            <button
              onClick={() => setActiveOrder(null)}
              className="no-print absolute right-4 top-4 rounded-full p-2 text-cream/70 hover:bg-cream/10 hover:text-cream transition-colors"
            >
              <X className="size-5" />
            </button>

            <div className="mx-auto flex items-center justify-center gap-3 mb-3">
              <img
                src={brewBunchLogo}
                alt="Brew and Bunch"
                className="size-11 rounded-full bg-white p-0.5 object-contain border border-gold/60"
              />
              <div className="flex size-12 items-center justify-center rounded-full bg-accent/20 text-accent ring-4 ring-accent/10">
                <CheckCircle className="size-7" />
              </div>
            </div>
            <span className="eyebrow text-accent">Brew and Bunch · Order Confirmed!</span>
            <h2 className="font-display text-2xl font-bold mt-1 text-cream">
              Thank You for Your Order
            </h2>
            <p className="text-sm text-cream/80 mt-1">
              Invoice / Order ID: <span className="font-mono font-bold text-accent">{activeOrder.orderNumber}</span>
            </p>
          </div>

          <div className="overflow-y-auto flex-1 p-5 sm:p-6 space-y-5">
            {/* Live Status Tracker */}
            <div className="rounded-2xl border border-border bg-background p-5">
              <div className="flex items-center justify-between text-xs font-semibold mb-4">
                <span className="flex items-center gap-1.5 text-foreground">
                  <Truck className="size-4 text-accent" /> Live Tracking Status
                </span>
                <span className="text-accent flex items-center gap-1">
                  <Calendar className="size-3.5" />
                  Estimated: {activeOrder.estimatedDeliveryDate}
                </span>
              </div>

              {/* Progress Steps */}
              <div className="relative flex justify-between">
                {/* Horizontal line */}
                <div className="absolute top-3.5 left-4 right-4 h-0.5 bg-border -z-0" />
                <div
                  className="absolute top-3.5 left-4 h-0.5 bg-accent -z-0 transition-all"
                  style={{
                    width:
                      activeStepIdx >= 4
                        ? "90%"
                        : activeStepIdx === 3
                        ? "62%"
                        : activeStepIdx === 2
                        ? "34%"
                        : "12%",
                  }}
                />

                {[
                  { idx: 1, label: "Confirmed" },
                  { idx: 2, label: "Roasting" },
                  { idx: 3, label: "Dispatched" },
                  { idx: 4, label: "Delivered" },
                ].map((s) => {
                  const isDone = activeStepIdx >= s.idx;
                  const isCurrent = activeStepIdx === s.idx;
                  return (
                    <div key={s.idx} className="relative z-10 text-center flex flex-col items-center">
                      <div
                        className={`size-7 rounded-full flex items-center justify-center text-xs font-bold shadow-sm ${
                          isDone
                            ? "bg-accent text-accent-foreground"
                            : isCurrent
                            ? "bg-secondary text-secondary-foreground animate-pulse"
                            : "bg-muted text-muted-foreground font-semibold"
                        }`}
                      >
                        {isDone ? (
                          s.idx === 2 ? (
                            <PackageCheck className="size-3.5" />
                          ) : (
                            "✓"
                          )
                        ) : (
                          s.idx
                        )}
                      </div>
                      <span
                        className={`text-[0.68rem] mt-1 ${
                          isDone ? "font-bold text-foreground" : "text-muted-foreground"
                        }`}
                      >
                        {s.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Items Summary */}
            <div className="rounded-2xl border border-border bg-background p-4 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Items in this Order ({activeOrder.items.length})
              </h4>
              <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                {activeOrder.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between text-xs py-1 border-b border-border/50 last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="size-11 rounded-lg object-cover border border-border"
                      />
                      <div>
                        <p className="font-semibold text-foreground">{item.name}</p>
                        <p className="text-muted-foreground text-[0.7rem]">
                          {item.weight} • {item.grind} • Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="font-bold text-foreground">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              {qualifiesForFreeDipBags && (
                <div className="flex items-center justify-between rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-700 dark:text-emerald-300">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <Gift className="size-3.5 text-accent" />
                    FREE Gift: Black Coffee Dip Bags (Worth ₹50)
                  </span>
                  <span className="font-bold">FREE</span>
                </div>
              )}

              {/* Price Breakdown */}
              <div className="pt-3 border-t border-border space-y-1.5 text-xs">
                <div className="flex justify-between text-muted-foreground">
                  <span>Items Subtotal (incl. 5% GST)</span>
                  <span>₹{activeOrder.subtotal}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Estimated GST Included (5%)</span>
                  <span>₹{Math.round(activeOrder.total - activeOrder.total / 1.05)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>
                    {activeOrder.shippingFee === 0 ? (
                      <span className="text-emerald-600 font-semibold">FREE</span>
                    ) : (
                      `₹${activeOrder.shippingFee}`
                    )}
                  </span>
                </div>
                {activeOrder.discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-medium">
                    <span>Total Savings</span>
                    <span>-₹{activeOrder.discount}</span>
                  </div>
                )}
              </div>

              {/* Price Details */}
              <div className="pt-2 border-t border-border flex items-center justify-between text-xs">
                <span className="text-muted-foreground">
                  Payment:{" "}
                  <strong className="text-foreground uppercase">
                    {activeOrder.paymentMethod === "razorpay"
                      ? "Razorpay Online Gateway"
                      : activeOrder.paymentMethod === "razorpay_link"
                      ? "Brew and Bunch Verified UPI Link"
                      : "Cash on Delivery"}
                  </strong>
                  {activeOrder.razorpayPaymentId && (
                    <span className="font-mono text-[0.65rem] text-muted-foreground block">
                      Ref: {activeOrder.razorpayPaymentId}
                    </span>
                  )}
                </span>
                <span className="text-base font-bold text-secondary dark:text-gold font-display">
                  Total: ₹{activeOrder.total}
                </span>
              </div>
              {activeOrder.paymentMethod === "razorpay_link" && (
                <div className="mt-2 p-2.5 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-between text-xs">
                  <span className="text-foreground font-medium">Complete UPI Payment:</span>
                  <a
                    href="https://razorpay.me/@prasadprabhakarvelip"
                    target="_blank"
                    rel="noreferrer"
                    className="text-primary underline font-semibold hover:opacity-80"
                  >
                    Open Brew and Bunch UPI Link ↗
                  </a>
                </div>
              )}
            </div>

            {/* Shipping Address */}
            <div className="flex items-start gap-3 p-3.5 rounded-xl border border-border bg-espresso/5 text-xs text-muted-foreground">
              <MapPin className="size-4 text-accent shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-foreground">
                  Delivering to: {activeOrder.shippingAddress.fullName} (+91{" "}
                  {activeOrder.shippingAddress.phone})
                </p>
                <p>
                  {activeOrder.shippingAddress.flatHouse},{" "}
                  {activeOrder.shippingAddress.streetArea},{" "}
                  {activeOrder.shippingAddress.city},{" "}
                  {activeOrder.shippingAddress.state} - {activeOrder.shippingAddress.pincode}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="no-print flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors shadow-sm"
              >
                <MessageCircle className="size-4" /> Send Order on WhatsApp
              </a>

              <button
                onClick={handlePrint}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
              >
                <Printer className="size-4" /> Print Receipt
              </button>

              <button
                onClick={() => setActiveOrder(null)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-secondary transition-colors"
              >
                <ShoppingBag className="size-4" /> Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
