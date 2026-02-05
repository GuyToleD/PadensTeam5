package Padens.Repositories;

import Padens.DBConnection;
import Padens.Exceptions.NotFoundException;
import Padens.Models.Transaction;
import org.springframework.stereotype.Repository;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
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

    public double getAccountExpensesInMonth(Date startDate, Date endDate, int accountNum)
            throws SQLException {
        final String GET_ACCOUNT_EXPENSES_IN_MONTH = "SELECT SUM(amount) AS sum\n" +
                "FROM padens.transaction \n" +
                "WHERE from_account_num = ?\n" +
                "\tAND date BETWEEN ? AND ?;";

        try (Connection connection = DBConnection.instance().connection();
             PreparedStatement statement = connection.prepareStatement(GET_ACCOUNT_EXPENSES_IN_MONTH)) {

            java.sql.Timestamp startDateTimeStamp = new java.sql.Timestamp(startDate.getTime());
            java.sql.Timestamp endDateTimeStamp = new java.sql.Timestamp(endDate.getTime());

            statement.setInt(1, accountNum);
            statement.setTimestamp(2, startDateTimeStamp);
            statement.setTimestamp(3, endDateTimeStamp);


            ResultSet resultSet = statement.executeQuery();

            if (resultSet.next()) {
                return resultSet.getDouble("sum");
            } else {
                return 0;
            }
        } catch (SQLException exception) {
            throw new SQLException("SQLException -> " + exception.getMessage());
        }
    }

    public double getAccountIncomesInMonth(Date startDate, Date endDate, int accountNum)
            throws SQLException {
        final String GET_ACCOUNT_EXPENSES_IN_MONTH = "SELECT SUM(amount) AS sum\n" +
                "FROM padens.transaction \n" +
                "WHERE to_account_num = ?\n" +
                "\tAND date BETWEEN ? AND ?;";

        try (Connection connection = DBConnection.instance().connection();
             PreparedStatement statement = connection.prepareStatement(GET_ACCOUNT_EXPENSES_IN_MONTH)) {

            java.sql.Timestamp startDateTimeStamp = new java.sql.Timestamp(startDate.getTime());
            java.sql.Timestamp endDateTimeStamp = new java.sql.Timestamp(endDate.getTime());

            statement.setInt(1, accountNum);
            statement.setTimestamp(2, startDateTimeStamp);
            statement.setTimestamp(3, endDateTimeStamp);


            ResultSet resultSet = statement.executeQuery();

            if (resultSet.next()) {
                return resultSet.getDouble("sum");
            } else {
                return 0;
            }
        } catch (SQLException exception) {
            throw new SQLException("SQLException -> " + exception.getMessage());
        }
    }

    public ArrayList<Double> getAccountDisectionSum(int accountNum) throws SQLException {
        final String GET_ACCOUNT_DISECTION_SUM = "SELECT SUM(amount)\n" +
                "FROM padens.transaction\n" +
                "WHERE from_account_num = ?\n" +
                "GROUP BY category\n" +
                "ORDER BY category ASC";

        try (Connection connection = DBConnection.instance().connection();
             PreparedStatement statement = connection.prepareStatement(GET_ACCOUNT_DISECTION_SUM)) {

            statement.setInt(1, accountNum);

            ResultSet resultSet = statement.executeQuery();

            if (resultSet.next()) {
                ArrayList<Double> disectionSum = new ArrayList<>();

                disectionSum.add(resultSet.getDouble("sum"));

                while (resultSet.next()) {
                    disectionSum.add(resultSet.getDouble("sum"));
                }

                return disectionSum;
            } else {
                return null;
            }
        } catch (SQLException exception) {
            throw new SQLException("SQLException -> " + exception.getMessage());
        }
    }
}
