#!/bin/bash

echo "Test Libraries: Checking availability and installation of popular libraries..."

# Créer un fichier pom.xml pour un projet Maven
cat > pom.xml <<EOL
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.example</groupId>
    <artifactId>library-test</artifactId>
    <version>1.0-SNAPSHOT</version>

    <dependencies>
        <!-- Add popular libraries here -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
            <version>3.0.0</version>
        </dependency>
        <dependency>
            <groupId>com.fasterxml.jackson.core</groupId>
            <artifactId>jackson-databind</artifactId>
            <version>2.15.0</version>
        </dependency>
        <dependency>
            <groupId>org.apache.commons</groupId>
            <artifactId>commons-lang3</artifactId>
            <version>3.12.0</version>
        </dependency>
    </dependencies>
</project>
EOL

# Utiliser Maven pour télécharger les dépendances
echo "Downloading libraries..."
mvn clean install

# Vérifier si les bibliothèques ont été téléchargées avec succès
if [ $? -eq 0 ]; then
  echo "Libraries installed successfully."
else
  echo "Failed to install libraries."
  exit 1
fi

