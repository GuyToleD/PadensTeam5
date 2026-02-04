DROP SCHEMA IF EXISTS padens CASCADE; 
CREATE SCHEMA padens;

DROP TABLE IF EXISTS padens.branch; 
CREATE TABLE padens.branch( 
    branch_num INTEGER PRIMARY KEY,  
    address TEXT NOT NULL, 
    branch_name TEXT NOT NULL, 
	phone TEXT NOT NULL, 
    has_atm BOOLEAN DEFAULT false,
	has_accessibility BOOLEAN DEFAULT false,
	opens_at TIME NOT NULL,
	closes_at TIME NOT NULL
); 

DROP TABLE IF EXISTS padens.category; 
CREATE TABLE padens.category( 
    id SERIAL PRIMARY KEY,  
    category_name TEXT NOT NULL UNIQUE
); 

DROP TABLE IF EXISTS padens.account; 
CREATE TABLE padens.account( 
    account_num INTEGER PRIMARY KEY,  
    balance FLOAT NOT NULL, 
    first_name TEXT NOT NULL,
	last_name TEXT NOT NULL,
	password TEXT NOT NULL
); 

DROP TABLE IF EXISTS padens.transaction; 
CREATE TABLE padens.transaction( 
    id SERIAL PRIMARY KEY,  
    amount FLOAT NOT NULL, 
    date DATE NOT NULL, 
	description TEXT NOT NULL, 
    category INTEGER NOT NULL,
	from_account_num INTEGER NOT NULL,
	to_account_num INTEGER NOT NULL,
	FOREIGN KEY (from_account_num) REFERENCES padens.account(account_num),
	FOREIGN KEY (to_account_num) REFERENCES padens.account(account_num),
	FOREIGN KEY (category) REFERENCES padens.category(id)
); 

COMMIT;

-- טבלת דירוגים
DROP TABLE IF EXISTS padens.ratings;

CREATE TABLE padens.ratings (
    id SERIAL PRIMARY KEY,
    account_num INTEGER NOT NULL,
    rating_value INTEGER NOT NULL CHECK (rating_value >= 1 AND rating_value <= 5),
    rating_date DATE NOT NULL DEFAULT CURRENT_DATE,
    FOREIGN KEY (account_num) REFERENCES padens.account(account_num) ON DELETE CASCADE
);

-- טבלת פניות
DROP TABLE IF EXISTS padens.inquiries;

CREATE TABLE padens.inquiries (
    id SERIAL PRIMARY KEY,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    account_num INTEGER NOT NULL,
    detail TEXT NOT NULL,
    inquiry_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (account_num) REFERENCES padens.account(account_num) ON DELETE CASCADE
);