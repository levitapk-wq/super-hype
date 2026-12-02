export const money = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export const phoneDigits = (value: string) => value.replace(/\D/g, "");