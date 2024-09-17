#!/bin/bash

echo "Test Development: Setting up a basic Spring Boot API..."

# Créer un fichier pom.xml pour Spring Boot
cat > pom.xml <<EOL
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.example</groupId>
    <artifactId>springboot-test</artifactId>
    <version>1.0-SNAPSHOT</version>

    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
            <version>3.0.0</version>
        </dependency>
    </dependencies>

    <build>
        <plugins>
            <plugin>
                <groupId>org.springframework.boot</groupId>
                <artifactId>spring-boot-maven-plugin</artifactId>
            </plugin>
        </plugins>
    </build>
</project>
EOL

# Créer un simple contrôleur Spring Boot
mkdir -p src/main/java/com/example/demo

cat > src/main/java/com/example/demo/DemoApplication.java <<EOL
package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class DemoApplication {

    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }

    @GetMapping("/api/hello")
    public String hello() {
        return "Hello, world!";
    }
}
EOL

# Compiler et exécuter l'application Spring Boot
mvn spring-boot:run &

# Attendre que l'application démarre
sleep 10

# Tester l'API pour s'assurer que tout fonctionne
echo "Testing the API..."
curl -X GET http://localhost:8080/api/hello

# Arrêter l'application
kill %1

