const loadRazorpayScript = () =>
  new Promise((resolve, reject) => {
    if (window.Razorpay) {
      resolve(window.Razorpay);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(window.Razorpay);
    script.onerror = () => reject(new Error("Failed to load Razorpay"));
    document.body.appendChild(script);
  });

export async function openRazorpayCheckout({
  keyId,
  order,
  payment,
  user,
  onSuccess,
  onFailure,
}) {
  if (!keyId) {
    onFailure?.(new Error("Razorpay is not configured for this checkout."));
    return;
  }

  if (payment?.devMode) {
    const devPaymentId = `pay_dev_${Date.now()}`;
    onSuccess({
      orderId: payment.id,
      paymentId: devPaymentId,
      signature: "dev_signature",
    });
    return;
  }

  try {
    const Razorpay = await loadRazorpayScript();

    const options = {
      key: keyId,
      amount: payment.amount,
      currency: payment.currency || "INR",
      name: "MakerHub",
      description: `Order #${order._id.slice(-8).toUpperCase()}`,
      order_id: payment.id,
      prefill: {
        name: user?.name || "",
        email: user?.email || "",
      },
      theme: { color: "#2563eb" },
      handler: (response) => {
        onSuccess({
          orderId: response.razorpay_order_id,
          paymentId: response.razorpay_payment_id,
          signature: response.razorpay_signature,
        });
      },
      modal: {
        ondismiss: () => onFailure?.(new Error("Payment cancelled")),
      },
    };

    const rzp = new Razorpay(options);
    rzp.on("payment.failed", (response) => {
      onFailure?.(new Error(response.error?.description || "Payment failed"));
    });
    rzp.open();
  } catch (error) {
    onFailure?.(
      error instanceof Error
        ? error
        : new Error("Unable to open payment gateway"),
    );
  }
}
