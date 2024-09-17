#!/bin/bash

echo "Starting Java Tests in Docker"

# Exécuter chaque test
echo "Running Installation Test"
./tests/testInstall.sh

echo "Running Libraries Test"
./tests/testLibraries.sh

echo "Running Security Test"
./tests/testSecurity.sh

echo "Running Development Test"
./tests/testDevelopment.sh

echo "All tests completed."

