package com.souptik.aihelpdesk.spring_ai_helpdeskbackend.controller;

import com.souptik.aihelpdesk.spring_ai_helpdeskbackend.service.AiService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@Data
@RequiredArgsConstructor
@RequestMapping("/api/v1/ai")
public class AiController {

    private final AiService aiService;

    @PostMapping
    public ResponseEntity<String> getResponse(
        @RequestBody String userQuery
    ){
        return ResponseEntity.ok(this.aiService.getResponseFromAi(userQuery));
    }
}
