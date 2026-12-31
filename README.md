# Internship Application Tracker

A RESTful backend for tracking internship applications,
built using Java and Spring Boot.

## Tech Stack

- Java 21
- Spring Boot
- Spring Data JPA
- Hibernate
- H2 Database
- Maven

## Features

- Create internship applications
- Retrieve all applications
- Update application status
- Input validation
- Global exception handling
- Persistent database storage

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /applications | Create application |
| GET | /applications | Get all applications |
| PATCH | /applications/{id}/status | Update status |

## Run Locally

mvn spring-boot:run

Server runs on port 8080.

## Architecture

Controller → Service → Repository → Database