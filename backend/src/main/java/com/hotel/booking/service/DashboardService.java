package com.hotel.booking.service;

import com.hotel.booking.dto.DashboardResponse;
import com.hotel.booking.entity.Booking;
import com.hotel.booking.entity.BookingStatus;
import com.hotel.booking.repository.BookingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final BookingRepository bookingRepository;

    public DashboardResponse getDashboardStats() {
        List<Booking> allBookings = bookingRepository.findAll();

        double totalRevenue = allBookings.stream()
                .filter(b -> b.getStatus() != BookingStatus.CANCELLED)
                .mapToDouble(Booking::getTotalPrice)
                .sum();

        Map<String, Long> bookingsByStatus = allBookings.stream()
                .collect(Collectors.groupingBy(b -> b.getStatus().name(), Collectors.counting()));

        Map<String, Long> bookingsByRoomType = allBookings.stream()
                .collect(Collectors.groupingBy(b -> b.getRoom().getType(), Collectors.counting()));

        return new DashboardResponse(
                allBookings.size(),
                totalRevenue,
                bookingRepository.countByStatus(BookingStatus.CONFIRMED),
                bookingRepository.countByStatus(BookingStatus.CANCELLED),
                bookingRepository.countByStatus(BookingStatus.COMPLETED),
                bookingsByStatus,
                bookingsByRoomType
        );
    }
}
