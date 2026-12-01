import sqlite3
import unittest
from pathlib import Path

class TestSQLite(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(':memory:')
        self.db.executescript((Path(__file__).resolve().parents[1] / 'src/database/schema.sql').read_text())
        self.db.execute("INSERT INTO categories VALUES (1,'Courses','EXPENSE','#123456','x')")
        self.db.execute("INSERT INTO categories VALUES (2,'Salaire','INCOME','#123456','x')")
    def tearDown(self):
        self.db.close()
    def transaction(self, amount=100, category=1, type_='EXPENSE'):
        self.db.execute("INSERT INTO transactions(title,amount,type,category_id,date,payment_method,created_at) VALUES (?,?,?,?,?,?,?)", ('Test',amount,type_,category,'2026-12-01','Carte','2026-12-01'))
    def test_crud(self):
        self.transaction()
        self.db.execute('UPDATE transactions SET amount=200 WHERE id=1')
        self.assertEqual(self.db.execute('SELECT amount FROM transactions').fetchone()[0],200)
        self.db.execute('DELETE FROM transactions WHERE id=1')
        self.assertEqual(self.db.execute('SELECT COUNT(*) FROM transactions').fetchone()[0],0)
    def test_amount(self):
        for amount in (0,-1,1.5):
            with self.assertRaises(sqlite3.IntegrityError): self.transaction(amount=amount)
    def test_category(self):
        with self.assertRaises(sqlite3.IntegrityError): self.transaction(category=2)
        self.transaction()
        with self.assertRaises(sqlite3.IntegrityError): self.db.execute('DELETE FROM categories WHERE id=1')
    def test_budget(self):
        self.db.execute('INSERT INTO budgets(category_id,amount,month,year) VALUES (NULL,100,12,2026)')
        with self.assertRaises(sqlite3.IntegrityError): self.db.execute('INSERT INTO budgets(category_id,amount,month,year) VALUES (NULL,100,12,2026)')
        with self.assertRaises(sqlite3.IntegrityError): self.db.execute('INSERT INTO budgets(category_id,amount,month,year) VALUES (2,100,12,2026)')

if __name__=='__main__': unittest.main()
