package Padens.Repositories;

import Padens.DBConnection;
import Padens.Exceptions.NotFoundException;
import Padens.Models.Account;
import Padens.Models.Category;
import org.springframework.stereotype.Repository;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

@Repository
public class AccountRepository {
    public Account getUser(int accountNum, String password) throws SQLException, NotFoundException {
        final String GET_ACCOUNT_QUERY =
                "SELECT account_num, balance, first_name, last_name, password\n" +
                        "FROM padens.account\n" +
                        "WHERE account_num = ? " +
                        "AND password = ?;";
        Account account = null;

        try (Connection connection = DBConnection.instance().connection();
             PreparedStatement statement = connection.prepareStatement(GET_ACCOUNT_QUERY)) {

            statement.setInt(1, accountNum);
            statement.setString(2, password);
            ResultSet resultSet = statement.executeQuery();

            if (resultSet.next()) {
                account = Account.createAccountFromResultset(resultSet);
            } else {
                throw new NotFoundException("account with account number " +
                        accountNum + " and password " + password + " does not exist");
            }
        } catch (SQLException exception) {
            throw new SQLException("SQLException -> " + exception.getMessage());
        }

        return account;
    }
}
