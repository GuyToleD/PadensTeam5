package Padens.Repositories;

import Padens.DBConnection;
import Padens.Models.Transaction;
import org.springframework.stereotype.Repository;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

@Repository
public class TransactionRepository {
    public List<Transaction> getAccountLastTransactions(int amountOfTransactions, int accountNum)
            throws SQLException {
        final String GET_LAST_TRANSACTIONS_BY_ACCOUNT_NUMBER =
                "SELECT id, amount, date, description, category, from_account_num, to_account_num\n" +
                "FROM padens.transaction\n" +
                "WHERE from_account_num = ? OR to_account_num = ?\n" +
                "ORDER BY date DESC\n" +
                "LIMIT ?;";

        List<Transaction> lastTransactions = new ArrayList<>();

        try (Connection connection = DBConnection.instance().connection();
             PreparedStatement statement = connection.prepareStatement(GET_LAST_TRANSACTIONS_BY_ACCOUNT_NUMBER)) {

            statement.setInt(1, accountNum);
            statement.setInt(2, accountNum);
            statement.setInt(3, amountOfTransactions);

            ResultSet resultSet = statement.executeQuery();

            while (resultSet.next()) {
                lastTransactions.add(Transaction.createTransactionFromResultSet(resultSet));
            }
        } catch (SQLException exception) {
            throw new SQLException("SQLException -> " + exception.getMessage());
        }

        return lastTransactions;
    }

    public void  addTransaction(Transaction transaction) throws SQLException {
        final  String INSERT_NEW_TRANSACTION = "INSERT INTO padens.transaction(\n" +
                "\tid, amount, date, description, category, from_account_num, to_account_num)\n" +
                "\tVALUES (DEFAULT, ?, ?, ?, ?, ?, ?);";

        try (Connection connection = DBConnection.instance().connection();
             PreparedStatement statement = connection.prepareStatement(INSERT_NEW_TRANSACTION)) {

            statement.setDouble(1, transaction.amount());
            statement.setDate(2, new Date(transaction.date().getTime()));
            statement.setString(3, transaction.description());
            statement.setInt(4, transaction.categoryId());
            statement.setInt(5, transaction.fromAccountNum());
            statement.setInt(6, transaction.toAccountNum());

            if (statement.executeUpdate() == 0) {
                throw new SQLException("data was not changed");
            }
        } catch (SQLException exception) {
            if (exception.getSQLState().equals("23503")) {
                throw new SQLIntegrityConstraintViolationException
                        ("Foreign key constraint violation:  " + exception.getMessage());
            } else {
                throw new SQLException("couldn't add Transaction " + exception.getMessage());
            }
        }
    }


}
