package com.lab.GraphQL.Exception;

public class SERVER_ERROR extends RuntimeException {
    public SERVER_ERROR() {
        super("Server error");
    }
}
