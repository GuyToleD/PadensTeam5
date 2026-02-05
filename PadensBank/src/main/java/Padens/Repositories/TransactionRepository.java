package Padens.Repositories;

import Padens.DBConnection;
import Padens.Exceptions.NotFoundException;
import Padens.Models.Transaction;
import org.springframework.stereotype.Repository;

import java.sql.*;
import java.time.LocalDate;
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
    public void  addTransaction(Transaction transaction) throws SQLException {
        final  String INSERT_NEW_TRANSACTION = "INSERT INTO padens.transaction(\n" +
                "\tid, amount, date, description, category, from_account_num, to_account_num)\n" +
                "\tVALUES (DEFAULT, ?, ?, ?, ?, ?, ?);";

        try (Connection connection = DBConnection.instance().connection();
             PreparedStatement statement = connection.prepareStatement(INSERT_NEW_TRANSACTION)) {

            statement.setDouble(1, transaction.amount());
            statement.setDate(2, java.sql.Date.valueOf(LocalDate.now()));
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
