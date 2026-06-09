export type UserRole = "admin" | "premium" | "free";

export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  role: UserRole;
  monthly_net_salary: number;
  is_active: boolean;
  created_at: string;
}

export type PlanTerm = "short" | "medium" | "long";
export type RuleType = "50_30_20" | "custom";

export interface CategoryBudget {
  id?: number;
  category_id: number;
  category_name: string;
  allocated_percentage: number;
  allocated_amount: number;
}

export interface FinancialPlan {
  id: number;
  user_id: number;
  name: string;
  term: PlanTerm;
  rule_type: RuleType;
  is_active: boolean;
  budgets: CategoryBudget[];
  created_at: string;
}

export type CategoryType = "income" | "expense" | "saving";

export interface Category {
  id: number;
  name: string;
  icon: string;
  color: string;
  type: CategoryType;
  is_system_default: boolean;
  user_id?: number | null;
}

export interface Transaction {
  id: number;
  user_id: number;
  category_id: number;
  category?: Category;
  amount: number;
  description: string;
  date: string;
  created_at: string;
}
