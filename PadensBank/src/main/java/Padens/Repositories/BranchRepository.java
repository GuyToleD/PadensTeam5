package Padens.Repositories;

import Padens.DBConnection;
import Padens.Models.Branch;
import org.springframework.stereotype.Repository;

import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

@Repository
public class BranchRepository {
    public List<Branch> getBranches() throws SQLException {
        final String GET_ALL_BRANCHES_QUERY = "SELECT branch_num, address, branch_name, phone, has_atm, has_accessibility, opens_at, closes_at\n" +
                "FROM padens.branch";
        List<Branch> branches = new ArrayList<>();

        try (Connection connection = DBConnection.instance().connection();
             Statement statement = connection.createStatement();
             ResultSet resultSet = statement.executeQuery(GET_ALL_BRANCHES_QUERY)){

            while (resultSet.next()) {
                branches.add(Branch.createCategoryFromResultset(resultSet));
            }
        } catch (SQLException exception) {
            throw new SQLException("SQLException -> " + exception.getMessage());
        }

        return branches;
    }
}
