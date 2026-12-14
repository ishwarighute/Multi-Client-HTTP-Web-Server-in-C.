# Multi-Client HTTP Server

## Description

A simple HTTP web server developed using C socket programming.

## Features

1. MIME Type Mapping
2. HTTP Request Parsing
3. Static File Serving
4. Multiple Client Connections using select()
5. Graceful Shutdown using Signal Handling

## Technologies

- C
- Socket Programming
- HTML
- CSS
- JavaScript

## Port

8080

## Compilation

gcc -Wall -Wextra -std=c11 -D_POSIX_C_SOURCE=200809L server.c -o server

## Execution

./server

## Access

http://localhost:8080

## Shutdown

Press CTRL+C.