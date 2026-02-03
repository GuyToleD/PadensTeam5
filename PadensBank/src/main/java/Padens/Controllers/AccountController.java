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
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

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
            logger.error("Error getting user with account number: " + accountNum + " and password: " + password);

            return new ResponseEntity<>(exception.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }




}
