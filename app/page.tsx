import { createClient } from "@supabase/supabase-js";
import Charts from "./components/Charts";

type OrderRow = {
  id: number;
  retailcrm_order_id: string;
  order_number: string | null;
  customer_name: string | null;
  phone: string | null;
  status: string | null;
  total_amount: number | null;
  currency: string | null;
  created_at: string | null;
};

async function getOrders(): Promise<OrderRow[]> {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    console.error(error);
    return [];
  }

  return data ?? [];
}

export default async function HomePage() {
  const orders = await getOrders();

  const totalOrders = orders.length;
  const totalRevenue = orders.reduce(
    (sum, order) => sum + Number(order.total_amount ?? 0),
    0
  );

  const byDayMap = new Map<string, number>();
  for (const order of orders) {
    const date = order.created_at
      ? new Date(order.created_at).toISOString().split("T")[0]
      : "unknown";

    byDayMap.set(date, (byDayMap.get(date) || 0) + 1);
  }

  const ordersByDay = Array.from(byDayMap.entries()).map(([date, count]) => ({
    date,
    orders: count,
  }));

  const byStatusMap = new Map<string, number>();
  for (const order of orders) {
    const status = order.status || "unknown";
    byStatusMap.set(status, (byStatusMap.get(status) || 0) + 1);
  }

  const ordersByStatus = Array.from(byStatusMap.entries()).map(
    ([status, count]) => ({
      status,
      count,
    })
  );

  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Orders Dashboard</h1>
          <p className="mt-2 text-slate-600">
            RetailCRM → Supabase mini dashboard
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-6 shadow">
            <p className="text-sm text-slate-500">Total Orders</p>
            <h2 className="mt-2 text-3xl font-bold">{totalOrders}</h2>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow">
            <p className="text-sm text-slate-500">Total Revenue</p>
            <h2 className="mt-2 text-3xl font-bold">
              {totalRevenue.toLocaleString()} ₸
            </h2>
          </div>
        </div>

        <Charts
          ordersByDay={ordersByDay}
          ordersByStatus={ordersByStatus}
        />

        <div className="rounded-2xl bg-white p-6 shadow">
          <h3 className="mb-4 text-xl font-semibold">Recent Orders</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b text-left">
                  <th className="px-3 py-2">Order #</th>
                  <th className="px-3 py-2">Customer</th>
                  <th className="px-3 py-2">Phone</th>
                  <th className="px-3 py-2">Status</th>
                  <th className="px-3 py-2">Amount</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b">
                    <td className="px-3 py-2">{order.order_number || "-"}</td>
                    <td className="px-3 py-2">{order.customer_name || "-"}</td>
                    <td className="px-3 py-2">{order.phone || "-"}</td>
                    <td className="px-3 py-2">{order.status || "-"}</td>
                    <td className="px-3 py-2">
                      {Number(order.total_amount ?? 0).toLocaleString()} {order.currency || ""}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}