package Padens.Models;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Time;

public class Branch {
    @JsonProperty
    private int number;
    @JsonProperty
    private String address;
    @JsonProperty
    private String name;
    @JsonProperty
    private String phone;
    @JsonProperty
    private boolean hasATM;
    @JsonProperty
    private boolean hasAccessibility;
    @JsonProperty
    private Time opensAt;
    @JsonProperty
    private Time closesAt;

    public Branch(int number, String address, String name, String phone, boolean hasATM,
                  boolean hasAccessibility, Time opensAt, Time closesAt) {
        this.number = number;
        this.address = address;
        this.name = name;
        this.phone = phone;
        this.hasATM = hasATM;
        this.hasAccessibility = hasAccessibility;
        this.opensAt = opensAt;
        this.closesAt = closesAt;
    }

    public static Branch createCategoryFromResultset(ResultSet resultSet) throws SQLException {
        return new Branch(resultSet.getInt("branch_num"), resultSet.getString("address"),
                resultSet.getString("branch_name"), resultSet.getString("phone"), resultSet.getBoolean("has_atm"),
                resultSet.getBoolean("has_accessibility"), resultSet.getTime("opens_at"),
                resultSet.getTime("closes_at"));
    }
}
