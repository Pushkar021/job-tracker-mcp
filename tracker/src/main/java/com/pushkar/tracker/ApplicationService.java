package com.pushkar.tracker;


import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ApplicationService {

    private final ApplicationRepository repository;

    public ApplicationService(ApplicationRepository repository) {
        this.repository = repository;
    }

    public Application createApplication(CreateApplicationRequest request) {

    Application application = new Application();

    application.setCompany(request.getCompany());
    application.setRole(request.getRole());
    application.setStatus(ApplicationStatus.APPLIED);

    return repository.save(application);
}

    public List<Application> getAllApplications() {
        return repository.findAll();
    }
    public Application updateStatus(Long id, ApplicationStatus status) {

  Application application = repository.findById(id)
    .orElseThrow(() -> new ApplicationNotFoundException(
        "Application not found"
    ));

    application.setStatus(status);

    return repository.save(application);
}
}