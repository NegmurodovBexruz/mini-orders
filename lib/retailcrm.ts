import "dotenv/config";
import axios from "axios";

const baseURL = process.env.RETAILCRM_BASE_URL;
const apiKey = process.env.RETAILCRM_API_KEY;

if (!baseURL || !apiKey) {
  throw new Error("RetailCRM env variables are missing");
}

export const retailCRM = axios.create({
  baseURL,
  headers: {
    "X-API-KEY": apiKey,
  },
});

export async function createRetailOrder(order: unknown, site?: string) {
  const params = new URLSearchParams();
  params.append("order", JSON.stringify(order));

  if (site) {
    params.append("site", site);
  }

  const response = await retailCRM.post("/api/v5/orders/create", params, {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  });

  return response.data;
}

export async function listRetailOrders(site?: string, page = 1) {
  const response = await retailCRM.get("/api/v5/orders", {
    params: {
      page,
      ...(site ? { site } : {}),
    },
  });

  return response.data;
}