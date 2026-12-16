// In-memory demo cart; no upload or order is sent to a server.
export type CartItem = {
  id: string; productId: string; name: string; unitPrice: number; quantity: number;
  size?: string; color?: string; artwork?: File;
  personalization?: { text: string; font: string; color: string };
};
