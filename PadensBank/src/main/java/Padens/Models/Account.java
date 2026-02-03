package Padens.Models;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.sql.ResultSet;
import java.sql.SQLException;

public class Account {
    @JsonProperty
    private int accountNum;
    @JsonProperty
    private double balance;
    @JsonProperty
    private String firstName;
    @JsonProperty
    private String lastName;
    @JsonProperty
    private String password;

    public Account(int accountNum, double balance, String firstName, String lastName, String password) {
        this.accountNum = accountNum;
        this.balance = balance;
        this.firstName = firstName;
        this.lastName = lastName;
        this.password = password;
    }

    public int accountNum() {
        return accountNum;
    }

    public void setAccountNum(int accountNum) {
        this.accountNum = accountNum;
    }

    public double balance() {
        return balance;
    }

    public void setBalance(double balance) {
        this.balance = balance;
    }

    public String firstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String lastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String password() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public static Account createAccountFromResultset(ResultSet resultSet) throws SQLException {
        return new Account(resultSet.getInt("account_num"),
                            resultSet.getDouble("balance"),
                            resultSet.getString("first_name"),
                            resultSet.getString("last_name"),
                            resultSet.getString("password"));
    }
}
