import { DEMO_WHATSAPP_NUMBER, isWhatsAppNumberPlaceholder } from "./config";
import { formatRs } from "./utils";

export type OrderLine = {
  name: string;
  option?: string;
  qty: number;
  unitPrice: number;
};

export type OrderDetails = {
  branchName: string;
  type: "pickup" | "delivery";
  lines: OrderLine[];
  name: string;
  phone: string;
  address?: string;
  notes?: string;
};

export function buildOrderMessage(order: OrderDetails): string {
  const subtotal = order.lines.reduce((sum, l) => sum + l.qty * l.unitPrice, 0);
  const items = order.lines.map((l) => {
    const label = l.option ? `${l.name} (${l.option})` : l.name;
    return `• ${l.qty} x ${label} = ${formatRs(l.qty * l.unitPrice)}`;
  });

  const parts = [
    "*New order: Imbiss* (concept demo)",
    "",
    `*Branch:* ${order.branchName}`,
    `*Order type:* ${order.type === "delivery" ? "Delivery" : "Pickup"}`,
    "",
    "*Items*",
    ...items,
    "",
    `*Total: ${formatRs(subtotal)}*`,
    "_Prices exclusive of taxes_",
    "",
    "*Customer*",
    `Name: ${order.name}`,
    `Phone: ${order.phone}`,
  ];
  if (order.type === "delivery" && order.address) parts.push(`Address: ${order.address}`);
  if (order.notes) parts.push(`Notes: ${order.notes}`);

  return parts.join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  const number = isWhatsAppNumberPlaceholder ? "" : DEMO_WHATSAPP_NUMBER;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
