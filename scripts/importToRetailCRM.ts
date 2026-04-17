import "dotenv/config";
import fs from "fs";
import path from "path";
import { createRetailOrder } from "../lib/retailcrm";

type MockOrderItem = {
  productName: string;
  quantity: number;
  initialPrice: number;
};

type MockOrder = {
  firstName: string;
  lastName?: string;
  phone: string;
  email?: string;
  orderType?: string;
  orderMethod?: string;
  status?: string;
  items: MockOrderItem[];
  delivery?: {
    address?: {
      city?: string;
      text?: string;
    };
  };
  customFields?: Record<string, unknown>;
};

function mapMockOrderToRetailCRM(order: MockOrder, index: number) {
  return {
    externalId: `mock-order-${index + 1}-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
    firstName: order.firstName,
    lastName: order.lastName || "",
    phone: order.phone,
    email: order.email || "",
    items: order.items.map((item, itemIndex) => ({
      offer: {
        externalId: `mock-product-${index + 1}-${itemIndex + 1}`,
        name: item.productName,
      },
      productName: item.productName,
      quantity: item.quantity,
      initialPrice: item.initialPrice,
    })),
  };
}

async function run() {
  const filePath = path.join(process.cwd(), "data", "mock_orders.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  const orders: MockOrder[] = JSON.parse(raw);

  if (!Array.isArray(orders) || orders.length === 0) {
    throw new Error("mock_orders.json is empty or invalid");
  }

  for (let i = 0; i < orders.length; i++) {
    const order = orders[i];
    const payload = mapMockOrderToRetailCRM(order, i);

    console.log(`Sending order ${i + 1}...`);

    try {
      const result = await createRetailOrder(
        payload,
        process.env.RETAILCRM_SITE
      );

      console.log(`✅ Success: ${result.id}`);
    } catch (error: any) {
      console.log(`❌ Failed order ${i + 1}`);

      if (error.response?.data) {
        console.dir(error.response.data, { depth: null });
      } else {
        console.error(error);
      }
    }
  }
}

run().catch((error) => {
  console.error("Import failed");

  if (error.response?.data) {
    console.dir(error.response.data, { depth: null });
  } else {
    console.error(error);
  }

  process.exit(1);
});