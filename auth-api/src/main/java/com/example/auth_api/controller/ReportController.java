
package com.example.auth_api.controller;

import com.example.auth_api.dto.MonthlyReportDTO;
import com.example.auth_api.service.ReportService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/reports")
public class ReportController {

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    @GetMapping("/monthly")
    public ResponseEntity<MonthlyReportDTO> getMonthlyReport(
            @RequestParam String month,
            Authentication authentication
    ) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                reportService.getMonthlyReport(month, email)
        );
    }

    @GetMapping("/category")
    public ResponseEntity<Map<String, Double>> getCategoryReport(
            @RequestParam String month,
            Authentication authentication
    ) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                reportService.getCategoryReport(month, email)
        );
    }
}