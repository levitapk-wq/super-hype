export type Product = {
  id: string; name: string; description: string; category: string; price: number;
  image_url: string; active: boolean; featured?: boolean; sizes?: string[];
};
export type CartItem = { product: Product; quantity: number; size: string; notes: string };
export type OrderStatus = "Recebido" | "Confirmado" | "Em preparação" | "Saiu para entrega" | "Concluído" | "Cancelado";
export type Checkout = {
  name: string; phone: string; fulfillment: "Entrega" | "Retirada"; cep: string;
  street: string; number: string; neighborhood: string; complement: string; reference: string;
  payment: "Pix" | "Dinheiro" | "Cartão de crédito" | "Cartão de débito"; changeFor: string; notes: string;
};