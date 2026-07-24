package com.hotel.booking.service;

import com.hotel.booking.dto.RoomRequest;
import com.hotel.booking.entity.Booking;
import com.hotel.booking.entity.BookingStatus;
import com.hotel.booking.entity.Room;
import com.hotel.booking.exception.ResourceNotFoundException;
import com.hotel.booking.repository.BookingRepository;
import com.hotel.booking.repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RoomService {

    private final RoomRepository roomRepository;
    private final BookingRepository bookingRepository;

    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }

    public Room getRoomById(Long id) {
        return roomRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Room not found with id: " + id));
    }

    public Room addRoom(RoomRequest request) {
        Room room = new Room();
        mapRequestToRoom(request, room);
        return roomRepository.save(room);
    }

    public Room updateRoom(Long id, RoomRequest request) {
        Room room = getRoomById(id);
        mapRequestToRoom(request, room);
        return roomRepository.save(room);
    }

    public void deleteRoom(Long id) {
        Room room = getRoomById(id);
        roomRepository.delete(room);
    }

    public List<Room> searchRooms(String type, Double minPrice, Double maxPrice,
                                   LocalDate checkIn, LocalDate checkOut) {
        List<Room> rooms = roomRepository.searchRooms(type, minPrice, maxPrice);

        if (checkIn != null && checkOut != null) {
            rooms = rooms.stream()
                    .filter(r -> isRoomAvailable(r.getId(), checkIn, checkOut))
                    .toList();
        }
        return rooms;
    }

    public boolean isRoomAvailable(Long roomId, LocalDate checkIn, LocalDate checkOut) {
        List<Booking> overlapping = bookingRepository.findOverlappingBookings(roomId, checkIn, checkOut);
        return overlapping.isEmpty();
    }

    private void mapRequestToRoom(RoomRequest request, Room room) {
        room.setRoomNumber(request.getRoomNumber());
        room.setType(request.getType());
        room.setPricePerNight(request.getPricePerNight());
        room.setDescription(request.getDescription());
        room.setImageUrl(request.getImageUrl());
        room.setCapacity(request.getCapacity());
        room.setAvailable(request.getAvailable() == null ? true : request.getAvailable());
    }
}
