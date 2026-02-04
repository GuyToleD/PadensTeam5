package Padens.Services;

import Padens.Models.Transaction;
import Padens.Repositories.TransactionRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.sql.SQLException;
import java.util.List;

@Service
public class TransactionService {
    private final TransactionRepository transactionRepository;

    final Logger logger = LoggerFactory.getLogger(TransactionService.class);

    @Autowired
    public TransactionService(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    public List<Transaction> getAccountLastTransactions (int accountNum) throws SQLException {
        final int AMOUNT_OF_TRANSACTIONS = 5;

        logger.info("Getting the last " + AMOUNT_OF_TRANSACTIONS
                + " transactions from account: " + accountNum);

        return this.transactionRepository.getAccountLastTransactions(AMOUNT_OF_TRANSACTIONS, accountNum);
    }

    public void addTransaction (Transaction transaction) throws  SQLException {
        this.transactionRepository.addTransaction(transaction);
    }



}
