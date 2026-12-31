package com.pushkar.tracker;

import org.springframework.web.bind.annotation.*;
import java.util.List;
import jakarta.validation.Valid;
@CrossOrigin(origins="https://hoppscotch.io/")

@RestController
@RequestMapping("/applications")
public class ApplicationController {

    private final ApplicationService service;

    public ApplicationController(ApplicationService service) {
        this.service = service;
    }
@PostMapping
public Application create(
    @Valid @RequestBody CreateApplicationRequest request
) {
    return service.createApplication(request);
}
    @GetMapping
    public List<Application> getAll() {
        return service.getAllApplications();
    }
    @PatchMapping("/{id}/status")
public Application updateStatus(
    @PathVariable Long id,
    @Valid @RequestBody UpdateStatusRequest request
) {
    return service.updateStatus(id, request.getStatus());
}
}