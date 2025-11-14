package com.souptik.aihelpdesk.spring_ai_helpdeskbackend.model;


import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import com.fasterxml.jackson.annotation.JsonAlias;

@Entity
@Table(name="help_desk_table")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Ticket {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Map Java field 'summary' to existing DB column 'summery' and accept both names from JSON/tooling
    @Lob
    @Column(name = "summery")
    @JsonAlias({"summery", "Summary"})
    private String summary;

    @Enumerated(EnumType.STRING)
    private Priority priority;

    @Column(length = 1000)
    private String description;

    // Optional category captured from prompt guidance
    private String category;

    private String email;

    @Enumerated(EnumType.STRING)
    private Status status;

    @JsonAlias("createdOn")
    private LocalDateTime createdAt;

    @JsonAlias("updatedOn")
    private LocalDateTime updatedAt;

    @PrePersist
    void preSave(){
        if(this.createdAt == null){
            this.createdAt=LocalDateTime.now();
        }
        this.updatedAt=LocalDateTime.now();
    }

    @PreUpdate
    void preUpdate(){
        this.updatedAt=LocalDateTime.now();
    }
}
