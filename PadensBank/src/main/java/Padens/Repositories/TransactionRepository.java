package Padens.Repositories;

import Padens.DBConnection;
import Padens.Models.Transaction;
import org.springframework.stereotype.Repository;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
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
}
