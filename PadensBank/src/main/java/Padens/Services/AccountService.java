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
        logger.info("Getting user with account number: " + accountNum + " and password: " + password);

        return this.accountRepository.getUser(accountNum, password);
    }
}
