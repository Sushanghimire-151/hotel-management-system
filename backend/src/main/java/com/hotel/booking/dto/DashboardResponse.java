package com.hotel.booking.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DashboardResponse {
    private long totalBookings;
    private double totalRevenue;
    private long confirmedBookings;
    private long cancelledBookings;
    private long completedBookings;
    private Map<String, Long> bookingsByStatus;
    private Map<String, Long> bookingsByRoomType;
}
