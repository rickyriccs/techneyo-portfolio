/**
 * Non-blocking Telegram Bot notification helper.
 * Configured via TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID environment variables.
 */

function escapeHtml(value) {
  if (value === null || value === undefined) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function sendTelegramMessage(text) {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatIdsRaw = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!token || !chatIdsRaw) {
    return;
  }

  const chatIds = chatIdsRaw
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);

  if (chatIds.length === 0) {
    return;
  }

  const url = `https://api.telegram.org/bot${token}/sendMessage`;

  await Promise.all(
    chatIds.map(async (chatId) => {
      try {
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text,
            parse_mode: "HTML",
            disable_web_page_preview: true,
          }),
        });

        if (!res.ok) {
          const errBody = await res.text();
          console.warn(`Telegram alert failed for chat ${chatId}:`, res.status, errBody);
        }
      } catch (err) {
        console.warn(`Failed to dispatch Telegram alert for chat ${chatId}:`, err.message);
      }
    })
  );
}

export async function notifyTelegramEnquiry(payload) {
  const location = [payload.city, payload.state].filter(Boolean).join(", ");
  const lines = [
    "🔥 <b>New Customer Enquiry</b>",
    "",
    `<b>Name:</b> ${escapeHtml(payload.name)}`,
    `<b>Phone:</b> ${escapeHtml(payload.phone)}`,
    payload.business_name ? `<b>Business:</b> ${escapeHtml(payload.business_name)}` : null,
    payload.email ? `<b>Email:</b> ${escapeHtml(payload.email)}` : null,
    location ? `<b>Location:</b> ${escapeHtml(location)}` : null,
    `<b>Service:</b> ${escapeHtml(payload.service_required || "General")}`,
    payload.budget_range ? `<b>Budget:</b> ${escapeHtml(payload.budget_range)}` : null,
    `<b>Source Page:</b> ${escapeHtml(payload.source_page || "Direct")}`,
    "",
    `<b>Message / Requirements:</b>\n${escapeHtml(payload.message || "No notes provided")}`,
  ].filter((line) => line !== null);

  return sendTelegramMessage(lines.join("\n"));
}

export async function notifyTelegramBooking(payload) {
  const lines = [
    "💳 <b>New Booking Recorded</b>",
    "",
    `<b>Name:</b> ${escapeHtml(payload.customer_name)}`,
    `<b>Phone:</b> ${escapeHtml(payload.customer_phone)}`,
    `<b>Email:</b> ${escapeHtml(payload.customer_email)}`,
    payload.business_name ? `<b>Business:</b> ${escapeHtml(payload.business_name)}` : null,
    `<b>Advance Paid:</b> ${escapeHtml(payload.advance_amount_paid ?? 0)} ${escapeHtml(payload.currency || "INR")}`,
    payload.total_plan_price ? `<b>Total Plan:</b> ${escapeHtml(payload.total_plan_price)} ${escapeHtml(payload.currency || "INR")}` : null,
    `<b>Payment Status:</b> ${escapeHtml(payload.payment_status || "paid")}`,
    payload.razorpay_payment_id ? `<b>Payment ID:</b> <code>${escapeHtml(payload.razorpay_payment_id)}</code>` : null,
  ].filter((line) => line !== null);

  return sendTelegramMessage(lines.join("\n"));
}
