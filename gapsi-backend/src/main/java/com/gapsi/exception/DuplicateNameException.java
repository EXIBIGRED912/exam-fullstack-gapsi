package com.gapsi.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.BAD_REQUEST)
public class DuplicateNameException extends RuntimeException {
    public DuplicateNameException(String nombre) {
        super("El proveedor con nombre '" + nombre + "' ya existe.");
    }
}
