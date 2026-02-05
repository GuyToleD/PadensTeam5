package Padens.Controllers;

import Padens.Exceptions.NotFoundException;
import Padens.Models.Account;
import Padens.Models.Category;
import Padens.Services.AccountService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.sql.SQLException;
import java.sql.SQLIntegrityConstraintViolationException;

@RestController
@RequestMapping("/accounts")
public class AccountController {

    private final AccountService accountService;

    final Logger logger = LoggerFactory.getLogger(AccountController.class);

    @Autowired
    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    @GetMapping("/login/{accountNum}/{password}")
    public ResponseEntity<Object> getUser(@PathVariable int accountNum, @PathVariable String password) {
        try {
            Account account = this.accountService.getUser(accountNum, password);

            return ResponseEntity.ok(account);
        } catch (NotFoundException e) {
            logger.info(e.getMessage());

            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        } catch (Exception exception) {
            logger.error("Error getting user with account number: " + accountNum);

            return new ResponseEntity<>(exception.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping("/{accountNum}/balance")
    public ResponseEntity<Object> getBalance(@PathVariable int accountNum) {
        try {
            int balance = this.accountService.getBalance(accountNum);

            return ResponseEntity.ok(balance);
        } catch (NotFoundException e) {
            logger.info(e.getMessage());

            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        } catch (Exception exception) {
            logger.error("Error getting user with account number: " + accountNum);

            return new ResponseEntity<>(exception.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }


    @PatchMapping("/{accountNum}/update")
    public ResponseEntity<Object> updateBalance(@RequestBody double newAmount,
                                                @PathVariable int accountNum) {
        try {
            this.accountService.updateBalance(newAmount, accountNum);

            return new ResponseEntity<>("account with id" + accountNum +  " was successfully updated." ,
                    HttpStatus.ACCEPTED);
        } catch (SQLIntegrityConstraintViolationException e) {
            return new ResponseEntity<>(
                    "No account exists with given account number " +
                            accountNum, HttpStatus.NOT_FOUND);
        } catch (SQLException exception) {
            return new ResponseEntity<>(
                    "Error inserting new Transaction -> " +
                            exception.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    @PatchMapping("/{accountNum}/add")
    public ResponseEntity<Object> addToBalance(@RequestBody double amountToAdd,
                                                @PathVariable int accountNum) {
        try {
            this.accountService.addToBalance(amountToAdd, accountNum);

            return new ResponseEntity<>("account with id" + accountNum +  " was successfully updated." ,
                    HttpStatus.ACCEPTED);
        } catch (SQLIntegrityConstraintViolationException e) {
            return new ResponseEntity<>(
                    "No account exists with given account number " +
                            accountNum, HttpStatus.NOT_FOUND);
        } catch (SQLException exception) {
            return new ResponseEntity<>(
                    "Error inserting new Transaction -> " +
                            exception.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

}
