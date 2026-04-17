import "dotenv/config";
import { supabaseAdmin } from "../lib/supabase";
import { sendTelegramMessage } from "../lib/telegram";

type OrderRow = {
  retailcrm_order_id: string;
  order_number: string | null;
  customer_name: string | null;
  phone: string | null;
  status: string | null;
  total_amount: number | null;
  currency: string | null;
  notified: boolean | null;
};

async function run() {
  const { data: orders, error } = await supabaseAdmin
    .from("orders")
    .select("*")
    .eq("notified", false);

  if (error) {
    console.error("Failed to fetch orders from Supabase");
    console.error(error);
    process.exit(1);
  }

  if (!orders || orders.length === 0) {
    console.log("No unnotified orders found");
    return;
  }

  const largeOrders = orders.filter(
    (order: OrderRow) => Number(order.total_amount ?? 0) > 50000
  );

  if (largeOrders.length === 0) {
    console.log("No large orders above 50000 found");
    return;
  }

  for (const order of largeOrders) {
    const message = [
      "New large order detected",
      `Order: ${order.order_number ?? "-"}`,
      `Customer: ${order.customer_name ?? "-"}`,
      `Phone: ${order.phone ?? "-"}`,
      `Amount: ${Number(order.total_amount ?? 0).toLocaleString()} ₸`,
      `Status: ${order.status ?? "-"}`,
    ].join("\n");

    await sendTelegramMessage(message);

    const { error: updateError } = await supabaseAdmin
      .from("orders")
      .update({ notified: true })
      .eq("retailcrm_order_id", order.retailcrm_order_id);

    if (updateError) {
      console.error("Failed to update notified flag");
      console.error(updateError);
    } else {
      console.log(`Telegram sent for order ${order.order_number}`);
    }
  }
}

run().catch((error) => {
  console.error("Notifier failed:");
  console.error(error);
  process.exit(1);
});