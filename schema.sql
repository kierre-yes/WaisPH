CREATE TABLE IF NOT EXISTS strategies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    method TEXT NOT NULL,
    daily_target INTEGER,
    description TEXT
);

CREATE TABLE IF NOT EXISTS savings_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    strategy_id INTEGER,
    amount INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO strategies (name, method, daily_target, description) VALUES 
('Invisible 20', 'nudge', 20, 'Never spend a 20-peso bill. If it touches your hand, it goes to savings.'),
('Milk Tea Substitution', 'substitution', 150, 'Instead of buying a drink, transfer the price to your savings.'),
('Reverse 52-Week', 'reverse', 500, 'Start big (P500) while motivated, decrease by P10 every week.');
