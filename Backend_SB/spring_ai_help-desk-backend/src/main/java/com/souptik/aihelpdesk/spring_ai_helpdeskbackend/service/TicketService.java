package com.souptik.aihelpdesk.spring_ai_helpdeskbackend.service;


import com.souptik.aihelpdesk.spring_ai_helpdeskbackend.model.Ticket;
import com.souptik.aihelpdesk.spring_ai_helpdeskbackend.repository.TicketRepository;
import jakarta.transaction.Transactional;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.beans.Transient;

@Service
@Data
@RequiredArgsConstructor
public class TicketService {

    private final TicketRepository ticketRepository;

    // create ticket logic
    @Transactional
    public Ticket createTicket(Ticket ticket){
        ticket.setId(null);
        return ticketRepository.save(ticket);
    }

    // get ticket by id logic
    @Transactional
    public Ticket getTicketById(Long id){
        return ticketRepository.findById(id).orElse(null);
    }

    // get ticket by username logic
    @Transactional
    public Ticket getTicketByEmailId(String email){
        return ticketRepository.findByEmail(email).orElse(null);
    }

    // update ticket logic
    @Transactional
    public Ticket updateTicket(Ticket ticket){
        return ticketRepository.save(ticket);
    }

    // delete ticket logic

}
