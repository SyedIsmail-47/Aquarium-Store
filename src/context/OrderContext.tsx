import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type OrderLink = {
  href: string;
  label: string;
};

type OrderContextValue = {
  order: OrderLink | null;
  setOrder: (order: OrderLink | null) => void;
};

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [order, setOrder] = useState<OrderLink | null>(null);
  const value = useMemo(() => ({ order, setOrder }), [order]);
  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder(): OrderContextValue {
  const value = useContext(OrderContext);
  if (!value) throw new Error("useOrder must be used inside OrderProvider");
  return value;
}
