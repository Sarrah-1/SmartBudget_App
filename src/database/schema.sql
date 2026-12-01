PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS categories (
 id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL CHECK(length(trim(name))>0),
 type TEXT NOT NULL CHECK(type IN ('INCOME','EXPENSE')), color TEXT NOT NULL, icon TEXT NOT NULL,
 UNIQUE(name,type)
);
CREATE TABLE IF NOT EXISTS transactions (
 id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL CHECK(length(trim(title))>0),
 amount INTEGER NOT NULL CHECK(typeof(amount)='integer' AND amount>0), type TEXT NOT NULL CHECK(type IN ('INCOME','EXPENSE')),
 category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE RESTRICT, date TEXT NOT NULL,
 payment_method TEXT NOT NULL, description TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS budgets (
 id INTEGER PRIMARY KEY AUTOINCREMENT, category_id INTEGER REFERENCES categories(id) ON DELETE RESTRICT,
 amount INTEGER NOT NULL CHECK(typeof(amount)='integer' AND amount>0), month INTEGER NOT NULL CHECK(month BETWEEN 1 AND 12), year INTEGER NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS budget_unique ON budgets(COALESCE(category_id,0),month,year);
CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TRIGGER IF NOT EXISTS transaction_insert BEFORE INSERT ON transactions
WHEN NOT EXISTS(SELECT 1 FROM categories WHERE id=NEW.category_id AND type=NEW.type)
BEGIN SELECT RAISE(ABORT,'Catégorie incompatible'); END;
CREATE TRIGGER IF NOT EXISTS transaction_update BEFORE UPDATE ON transactions
WHEN NOT EXISTS(SELECT 1 FROM categories WHERE id=NEW.category_id AND type=NEW.type)
BEGIN SELECT RAISE(ABORT,'Catégorie incompatible'); END;
CREATE TRIGGER IF NOT EXISTS budget_insert BEFORE INSERT ON budgets
WHEN NEW.category_id IS NOT NULL AND NOT EXISTS(SELECT 1 FROM categories WHERE id=NEW.category_id AND type='EXPENSE')
BEGIN SELECT RAISE(ABORT,'Catégorie de dépense requise'); END;
CREATE TRIGGER IF NOT EXISTS budget_update BEFORE UPDATE ON budgets
WHEN NEW.category_id IS NOT NULL AND NOT EXISTS(SELECT 1 FROM categories WHERE id=NEW.category_id AND type='EXPENSE')
BEGIN SELECT RAISE(ABORT,'Catégorie de dépense requise'); END;
CREATE TRIGGER IF NOT EXISTS category_update BEFORE UPDATE OF type ON categories
WHEN NEW.type<>OLD.type AND (EXISTS(SELECT 1 FROM transactions WHERE category_id=OLD.id) OR EXISTS(SELECT 1 FROM budgets WHERE category_id=OLD.id))
BEGIN SELECT RAISE(ABORT,'Catégorie utilisée'); END;
