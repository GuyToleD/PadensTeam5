package Padens.Controllers;

import Padens.Models.Transaction;
import Padens.Services.TransactionService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.sql.SQLException;
import java.sql.SQLIntegrityConstraintViolationException;
import java.util.List;

@RestController
@RequestMapping("/transactions")
public class TransactionController {
    private final TransactionService transactionService;

    final Logger logger = LoggerFactory.getLogger(TransactionController.class);

    @Autowired
    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    @GetMapping("/{accountNum}")
    public ResponseEntity<Object> getAccountLastTransactions(@PathVariable int accountNum) {
        try {
            List<Transaction> lastTransactions = this.transactionService.getAccountLastTransactions(accountNum);

            return ResponseEntity.ok(lastTransactions);
        } catch (Exception exception) {
            logger.error("Error getting transactions of account: " + accountNum);

            return new ResponseEntity<>(exception.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @PostMapping("")
    public ResponseEntity<Object> addTransaction(@RequestBody Transaction transaction) {
        try {
            this.transactionService.addTransaction(transaction);

            return ResponseEntity.status(HttpStatus.OK).body("transaction from account number " + transaction.fromAccountNum() +
                    " was successfully added.");
//            return ResponseEntity.ok("transaction from account number " + transaction.fromAccountNum() +
//                    " was successfully added.");
        } catch (SQLIntegrityConstraintViolationException e) {
            return new ResponseEntity<>(
                    "No account exists with given account number " +
                            transaction.toAccountNum(), HttpStatus.NOT_FOUND);
        } catch (SQLException exception) {
            return new ResponseEntity<>(
                    "Error inserting new Transaction -> " +
                            exception.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
