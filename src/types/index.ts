export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface Budget {
  id: number;
  category: string;
  monthlyLimit: number;
  month: string;
}

export interface Transaction {
  id: number;
  amount: number;
  category: string;
  description: string;
  type: "INCOME" | "EXPENSE";
  date: string;
}