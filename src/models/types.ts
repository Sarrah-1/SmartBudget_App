export type TypeTransaction = 'INCOME' | 'EXPENSE';
export interface Categorie { id: number; name: string; type: TypeTransaction; color: string; icon: string }
export interface Transaction { id: number; title: string; amount: number; type: TypeTransaction; category_id: number; date: string; payment_method: string; description: string; created_at: string }
export type TransactionForm = Omit<Transaction, 'id' | 'created_at'>;
export interface Budget { id: number; category_id: number | null; amount: number; month: number; year: number }
export interface Donnees { categories: Categorie[]; transactions: Transaction[]; budgets: Budget[]; devise: string; sombre: boolean }
