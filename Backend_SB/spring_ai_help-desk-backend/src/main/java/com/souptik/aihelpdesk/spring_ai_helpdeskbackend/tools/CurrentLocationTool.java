package com.souptik.aihelpdesk.spring_ai_helpdeskbackend.tools;

import org.springframework.ai.tool.annotation.Tool;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
public class CurrentLocationTool {

    private final RestTemplate restTemplate = new RestTemplate();

    @Tool(description = "Get user's location based on their IP address.")
    public String getUserLocation() {
        String url = "https://ipapi.co/json/";
        return restTemplate.getForObject(url, String.class); // You can parse it if you want city/country only
    }
}
