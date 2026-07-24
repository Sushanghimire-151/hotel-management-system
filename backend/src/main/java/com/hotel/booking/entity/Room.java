package com.hotel.booking.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "rooms")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Room {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String roomNumber;

    @Column(nullable = false)
    private String type; // e.g. SINGLE, DOUBLE, DELUXE, SUITE

    @Column(nullable = false)
    private Double pricePerNight;

    @Column(length = 2000)
    private String description;

    private String imageUrl;

    private Integer capacity;

    @Column(nullable = false)
    private Boolean available = true;
}
