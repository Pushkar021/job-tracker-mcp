package com.pushkar.tracker;

import jakarta.persistence.*;

@Entity
@Table(name = "applications")

public class Application {
      @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
     private Long id;

    private String company;
    private String role;

    @Enumerated(EnumType.STRING)
    private ApplicationStatus status = ApplicationStatus.APPLIED;

    public Application() {
    }

    public Long getId() {
        return id;
    }

    public String getCompany() {
        return company;
    }

    public void setCompany(String company) {
        this.company = company;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public ApplicationStatus getStatus() {
        return status;
    }

    public void setStatus(ApplicationStatus status) {
        this.status = status;
    }
}