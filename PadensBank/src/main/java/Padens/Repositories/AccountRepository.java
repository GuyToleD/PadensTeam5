package Padens.Repositories;

import Padens.DBConnection;
import Padens.Exceptions.NotFoundException;
import Padens.Models.Account;
import Padens.Models.Category;
import org.springframework.stereotype.Repository;

import java.sql.*;

@Repository
public class AccountRepository {
  public Account getUser(int accountNum, String password) throws SQLException, NotFoundException {
    final String GET_ACCOUNT_QUERY =
        "SELECT account_num, balance, first_name, last_name, password\n"
            + "FROM padens.account\n"
            + "WHERE account_num = ? "
            + "AND password = ?;";
    Account account = null;

    try (Connection connection = DBConnection.instance().connection();
        PreparedStatement statement = connection.prepareStatement(GET_ACCOUNT_QUERY)) {

      statement.setInt(1, accountNum);
      statement.setString(2, password);
      ResultSet resultSet = statement.executeQuery();

      if (resultSet.next()) {
        account = Account.createAccountFromResultset(resultSet);
      } else {
        throw new NotFoundException(
            "account with account number "
                + accountNum
                + " and password "
                + password
                + " does not exist");
      }
    } catch (SQLException exception) {
      throw new SQLException("SQLException -> " + exception.getMessage());
    }

    return account;
  }

    public int getBalance(int accountNum) throws SQLException, NotFoundException {
        final String GET_ACCOUNT_QUERY =
                "SELECT balance\n"
                        + "FROM padens.account\n"
                        + "WHERE account_num = ? ;";

        int balance = 0;

        try (Connection connection = DBConnection.instance().connection();
             PreparedStatement statement = connection.prepareStatement(GET_ACCOUNT_QUERY)) {

            statement.setInt(1, accountNum);

            ResultSet resultSet = statement.executeQuery();

            if (resultSet.next()) {
        balance = resultSet.getInt(1);
      }
    } catch (SQLException exception) {
            throw new SQLException("SQLException -> " + exception.getMessage());
        }

        return balance;
    }


  public void updateBalance(double newAmount, int accountNum) throws SQLException {
    final String UPDATE_BALANCE =
        "UPDATE padens.account\n" + "\tSET balance= ? \n" + "\tWHERE account_num= ? ;";

    try (Connection connection = DBConnection.instance().connection();
        PreparedStatement statement = connection.prepareStatement(UPDATE_BALANCE)) {

      statement.setDouble(1, newAmount);
      statement.setInt(2, accountNum);

      if (statement.executeUpdate() == 0) {
        throw new SQLException("data was not changed");
      }
    } catch (SQLException exception) {
      if (exception.getSQLState().equals("23503")) {
        throw new SQLIntegrityConstraintViolationException(
            "Foreign key constraint violation:  " + exception.getMessage());
      } else {
        throw new SQLException("couldn't add Transaction " + exception.getMessage());
      }
    }
  }

    public void addToBalance(double AmountToAdd, int accountNum) throws SQLException {
        final String UPDATE_BALANCE =
                "UPDATE padens.account\n" + "\tSET balance= balance + ? \n" + "\tWHERE account_num= ? ;";

        try (Connection connection = DBConnection.instance().connection();
             PreparedStatement statement = connection.prepareStatement(UPDATE_BALANCE)) {

            statement.setDouble(1, AmountToAdd);
            statement.setInt(2, accountNum);

            if (statement.executeUpdate() == 0) {
                throw new SQLException("data was not changed");
            }
        } catch (SQLException exception) {
            if (exception.getSQLState().equals("23503")) {
                throw new SQLIntegrityConstraintViolationException(
                        "Foreign key constraint violation:  " + exception.getMessage());
            } else {
                throw new SQLException("couldn't add Transaction " + exception.getMessage());
            }
        }
    }
}
