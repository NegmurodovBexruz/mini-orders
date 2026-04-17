import "dotenv/config";
import { listRetailOrders } from "../lib/retailcrm";
import { supabaseAdmin } from "../lib/supabase";

type RetailOrder = {
  id: number | string;
  number?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  status?: string;
  totalSumm?: number;
  currency?: string;
  createdAt?: string;
};

function mapRetailOrderToDB(order: RetailOrder) {
  const fullName = [order.firstName, order.lastName]
    .filter(Boolean)
    .join(" ")
    .trim();

  return {
    retailcrm_order_id: String(order.id),
    order_number: order.number ?? null,
    customer_name: fullName || null,
    phone: order.phone ?? null,
    status: order.status ?? null,
    total_amount: order.totalSumm ?? 0,
    currency: "₸",
    created_at: order.createdAt ?? null,
  };
}

async function run() {
  const site = process.env.RETAILCRM_SITE;

  const result = await listRetailOrders(site, 1);
  const orders = result.orders ?? [];

  if (!Array.isArray(orders) || orders.length === 0) {
    console.log("No orders found in RetailCRM");
    return;
  }

  const mappedOrders = orders.map(mapRetailOrderToDB);

  const { error } = await supabaseAdmin
    .from("orders")
    .upsert(mappedOrders, {
      onConflict: "retailcrm_order_id",
    });

  if (error) {
    console.error("Supabase upsert failed:");
    console.error(error);
    process.exit(1);
  }

  console.log(`Synced ${mappedOrders.length} orders to Supabase`);
}

run().catch((error) => {
  console.error("Sync failed:");
  console.error(error);
  process.exit(1);
});