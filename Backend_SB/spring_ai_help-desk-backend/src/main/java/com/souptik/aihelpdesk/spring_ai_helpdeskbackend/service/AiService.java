package com.souptik.aihelpdesk.spring_ai_helpdeskbackend.service;

import com.souptik.aihelpdesk.spring_ai_helpdeskbackend.repository.TicketRepository;
import com.souptik.aihelpdesk.spring_ai_helpdeskbackend.tools.CurrentDateTimeTool;
import com.souptik.aihelpdesk.spring_ai_helpdeskbackend.tools.CurrentLocationTool;
import com.souptik.aihelpdesk.spring_ai_helpdeskbackend.tools.TicketDatabaseTools;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Data
public class AiService {

    private final ChatClient geminiChatClient;

    private final TicketDatabaseTools ticketDatabaseTools;
    private final CurrentDateTimeTool currentDateTimeTool;
    private final CurrentLocationTool currentLocationTool;

    @Value("classpath:/prompt/helpdesk_system.st")
    private Resource system_message;

    public String getResponseFromAi(String userQuery){
         return this.geminiChatClient
                 .prompt()
                 .tools(
                         ticketDatabaseTools ,
                         currentDateTimeTool,
                         currentLocationTool)
                 .advisors()
                 .user(userQuery)
                 .system(system -> system.text(system_message))
                 .call()
                 .content();
    }
}
