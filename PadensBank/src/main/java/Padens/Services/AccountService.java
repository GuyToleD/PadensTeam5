package Padens.Services;

import Padens.Exceptions.NotFoundException;
import Padens.Models.Account;
import Padens.Repositories.AccountRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.sql.SQLException;

@Service
public class AccountService {
    private final AccountRepository accountRepository;

    final Logger logger = LoggerFactory.getLogger(AccountService.class);

    @Autowired
    public AccountService(AccountRepository accountRepository) {
        this.accountRepository = accountRepository;
    }

    public Account getUser(int accountNum, String password) throws SQLException, NotFoundException{
        logger.info("Getting user with account number: " + accountNum);

        return this.accountRepository.getUser(accountNum, password);
    }

    public void updateBalance (double newAmount, int accountNum) throws SQLException {
        this.accountRepository.updateBalance(newAmount, accountNum);
        logger.info("updated acount: " + accountNum);
    }

    public void addToBalance (double amountToAdd, int accountNum) throws SQLException {
        this.accountRepository.addToBalance(amountToAdd, accountNum);
        logger.info("updated acount: " + accountNum);
    }

    public int getBalance(int accountNum) throws SQLException {
        int balance = this.accountRepository.getBalance(accountNum);
        logger.info("Getting balance of account number: " + accountNum);

        return balance;
    }
}
