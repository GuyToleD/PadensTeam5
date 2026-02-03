package Padens.Models;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.Date;

public class Transaction {
    @JsonProperty
    private int id;
    @JsonProperty
    private double amount;
    @JsonProperty
    private Date date;
    @JsonProperty
    private String description;
    @JsonProperty
    private int categoryId;
    @JsonProperty
    private int fromAccountNum;
    @JsonProperty
    private int toAccountNum;

    public Transaction(int id, double amount, Date date,
                       String description, int categoryId, int fromAccountNum, int toAccountNum) {
        this.id = id;
        this.amount = amount;
        this.date = date;
        this.description = description;
        this.categoryId = categoryId;
        this.fromAccountNum = fromAccountNum;
        this.toAccountNum = toAccountNum;
    }

    public int id() {
        return this.id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public double amount() {
        return this.amount;
    }

    public void setAmount(double amount) {
        this.amount = amount;
    }

    public Date date() {
        return this.date;
    }

    public void setDate(Date date) {
        this.date = date;
    }

    public String description() {
        return this.description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public int categoryId() {
        return this.categoryId;
    }

    public void setCategoryId(int categoryId) {
        this.categoryId = categoryId;
    }

    public int fromAccountNum() {
        return this.fromAccountNum;
    }

    public void setFromAccountNum(int fromAccountNum) {
        this.fromAccountNum = fromAccountNum;
    }

    public int toAccountNum() {
        return this.toAccountNum;
    }

    public void setToAccountNum(int toAccountNum) {
        this.toAccountNum = toAccountNum;
    }

    public static Transaction createTransactionFromResultSet(ResultSet rs) throws SQLException {
        return new Transaction(
                rs.getInt("id"),
                rs.getDouble("amount"),
                rs.getDate("date"),
                rs.getString("description"),
                rs.getInt("category"),
                rs.getInt("from_account_num"),
                rs.getInt("to_account_num")
        );
    }


}
