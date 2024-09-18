#!/bin/bash

echo "Test Database: Checking PostgreSQL connection and CRUD operations..."

# Ajouter les dépendances JDBC à `pom.xml`
cat >> pom.xml <<EOL
<dependency>
    <groupId>org.postgresql</groupId>
    <artifactId>postgresql</artifactId>
    <version>42.5.0</version>
</dependency>
EOL

# Recompiler le projet Maven
mvn clean install

# Créer une classe Java pour tester la connexion à PostgreSQL
cat > src/main/java/com/example/demo/DatabaseTest.java <<EOL
package com.example.demo;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;
import java.sql.Statement;

public class DatabaseTest {

    public static void main(String[] args) {
        String url = "jdbc:postgresql://postgres:5432/testdb";
        String user = "user";
        String password = "password";

        try (Connection conn = DriverManager.getConnection(url, user, password)) {
            System.out.println("Connected to PostgreSQL!");

            Statement stmt = conn.createStatement();
            stmt.execute("CREATE TABLE IF NOT EXISTS test_table (id SERIAL PRIMARY KEY, name VARCHAR(100))");
            stmt.execute("INSERT INTO test_table (name) VALUES ('test')");
            System.out.println("Table created and data inserted!");

            stmt.executeQuery("SELECT * FROM test_table");
            System.out.println("Data fetched from table!");

        } catch (SQLException e) {
            e.printStackTrace();
            System.out.println("Failed to connect to PostgreSQL.");
            System.exit(1);
        }
    }
}
EOL

# Exécuter le test de base de données
mvn exec:java -Dexec.mainClass=com.example.demo.DatabaseTest

