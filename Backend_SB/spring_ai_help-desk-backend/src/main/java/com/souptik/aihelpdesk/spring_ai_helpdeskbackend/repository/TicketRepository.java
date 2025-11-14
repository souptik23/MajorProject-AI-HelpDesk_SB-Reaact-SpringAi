package com.souptik.aihelpdesk.spring_ai_helpdeskbackend.repository;

import com.souptik.aihelpdesk.spring_ai_helpdeskbackend.model.Ticket;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface TicketRepository extends JpaRepository<Ticket,Long> {

//    Optional<Ticket> findById(long id);
    Optional<Ticket> findByEmail(String email);
}
