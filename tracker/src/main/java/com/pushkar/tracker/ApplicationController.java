package com.pushkar.tracker;

import org.springframework.web.bind.annotation.*;
import java.util.List;
@CrossOrigin(origins="https://hoppscotch.io/")
@RestController
@RequestMapping("/applications")
public class ApplicationController {

    private final ApplicationService service;

    public ApplicationController(ApplicationService service) {
        this.service = service;
    }

    @PostMapping
    public Application create(@RequestBody Application application) {
        return service.createApplication(application);
    }

    @GetMapping
    public List<Application> getAll() {
        return service.getAllApplications();
    }
    @PatchMapping("/{id}/status")
public Application updateStatus(
    @PathVariable Long id,
    @RequestBody UpdateStatusRequest request
) {
    return service.updateStatus(id, request.getStatus());
}
}