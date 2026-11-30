package com.bankease.exception;

/** A business rule was broken. The message is shown to the user. */
public class BankException extends RuntimeException {
    public BankException(String message) {
        super(message);
    }
}
