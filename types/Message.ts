export type Message = {
  text: string;
  from: "bot" | "user";
};

export type Conversatoin = {
  id: number;
  text: string;
  date: Date;
};
