#!/bin/bash

echo "Starting Node.js Tests"

# Exécuter chaque test
echo "Running Installation Test"
./tests/testInstall.sh

echo "Running Performance Test"
./tests/testPerformance.sh

echo "Running Scalability Test"
./tests/testScalability.sh

echo "Running Database Test"
./tests/testDatabase.sh

echo "Running Libraries Test"
./tests/testLibraries.sh

echo "Running Security Test"
./tests/testSecurity.sh

echo "Running Development Test"
./tests/testDevelopment.sh

echo "All tests completed."

