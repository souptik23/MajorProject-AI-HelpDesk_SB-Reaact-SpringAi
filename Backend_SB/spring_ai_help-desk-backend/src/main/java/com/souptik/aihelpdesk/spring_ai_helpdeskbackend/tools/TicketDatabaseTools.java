package com.souptik.aihelpdesk.spring_ai_helpdeskbackend.tools;

import com.souptik.aihelpdesk.spring_ai_helpdeskbackend.model.Ticket;
import com.souptik.aihelpdesk.spring_ai_helpdeskbackend.repository.TicketRepository;
import com.souptik.aihelpdesk.spring_ai_helpdeskbackend.service.TicketService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.ai.tool.annotation.Tool;
import org.springframework.ai.tool.annotation.ToolParam;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;

@Slf4j
@Component
@RequiredArgsConstructor
public class TicketDatabaseTools {

    private final TicketRepository ticketRepository;
    private final TicketService ticketService;


    // create new ticket
    @Tool(description = "This tool helps to create new ticket in database.")
    public Ticket createNewTicketTool(@ToolParam(description = "Ticket fields required to create new ticket") Ticket ticket){
        try {
            log.info("Creating new ticket for email: {}", ticket.getEmail());
            log.info("Ticket details: {}", ticket.toString());
            return ticketService.createTicket(ticket);
        } catch (Exception e) {
            log.error("Failed to create ticket for email {}: {}", ticket != null ? ticket.getEmail() : "<null>", e.getMessage(), e);
            throw new RuntimeException(e);
        }
    }

    // get ticket by username
    @Tool(description = "this tool helps to get ticket by username.")
    public Ticket getTicketByUsernameTool(@ToolParam(description = "email id whose ticket is required ") String email){
        return ticketService.getTicketByEmailId(email);
    }

    // update ticket tool
    @Tool(description ="This tool helps to update ticket.")
    public Ticket updateTicketTool(@ToolParam(description = "this is the updates ticket with the ticket id , to be saved in the database")Ticket ticket){
        return ticketService.updateTicket(ticket);
    }

    // delete the ticket tool
}
