package com.pushkar.tracker;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.*;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ApplicationNotFoundException.class)
    public ResponseEntity<String> handleError(
        ApplicationNotFoundException ex
    ) {
        return ResponseEntity.status(404).body(ex.getMessage());
    }
}