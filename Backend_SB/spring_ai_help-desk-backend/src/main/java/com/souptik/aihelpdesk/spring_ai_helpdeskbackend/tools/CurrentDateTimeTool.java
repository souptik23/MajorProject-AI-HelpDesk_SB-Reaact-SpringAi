package com.souptik.aihelpdesk.spring_ai_helpdeskbackend.tools;

import org.springframework.ai.tool.annotation.Tool;
import org.springframework.ai.tool.annotation.ToolParam;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class CurrentDateTimeTool {


    @Tool(description = "This tool provides the current date and time ")
    public LocalDateTime getCurrentDateTime() {
        return LocalDateTime.now();
    }
}
