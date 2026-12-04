import nodemailer from "nodemailer";
import { logger } from "./logger";

type OrderLine = {
  title: string;
  quantity: number;
  unitPrice: number;
  dimensions: string;
};

export type OrderNotice = {
  name: string;
  email: string;
  phone: string;
  city: string;
  note: string;
  lines: OrderLine[];
};

const money = (amount: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);

function message(order: OrderNotice) {
  const pieces = order.lines.map((line) => {
    const size = line.dimensions.trim() ? ` · ${line.dimensions.trim()}` : "";
    return `- ${line.quantity} × ${line.title}${size} — ${money(line.unitPrice)}`;
  });
  const total = order.lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
  return [
    `Nom : ${order.name}`,
    `E-mail : ${order.email}`,
    `Téléphone : ${order.phone}`,
    `Ville : ${order.city}`,
    ...(order.note.trim() ? [`Note : ${order.note.trim()}`] : []),
    "",
    "Pièces :",
    ...pieces,
    "",
    `Total : ${money(total)}`,
  ].join("\n");
}

export async function notifyOrder(order: OrderNotice) {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const to = process.env.NOTIFY_EMAIL?.trim();
  const port = Number(process.env.SMTP_PORT || 587);
  if (!host || !user || !pass || !to || !Number.isFinite(port)) {
    logger.info("Order email skipped: SMTP is not configured");
    return;
  }
  try {
    const transport = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });
    await transport.sendMail({
      from: user,
      to,
      replyTo: order.email,
      subject: `Nouvelle demande — ${order.name}`,
      text: message(order),
    });
    logger.info({ to }, "Order email sent");
  } catch (err) {
    logger.error({ err }, "Order email failed");
  }
}
