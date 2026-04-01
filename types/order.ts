export type OrderLine = {
  itemId: string;
  name: string;
  quantity: number;
};

export type OrderDraft = {
  lines: OrderLine[];
  notes: string;
  preferredDate: string;
  serviceAddress: string;
};
