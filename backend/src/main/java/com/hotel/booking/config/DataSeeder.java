package com.hotel.booking.config;

import com.hotel.booking.entity.Role;
import com.hotel.booking.entity.Room;
import com.hotel.booking.entity.User;
import com.hotel.booking.repository.RoomRepository;
import com.hotel.booking.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final RoomRepository roomRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (!userRepository.existsByEmail("admin@hotel.com")) {
            User admin = new User();
            admin.setFullName("Hotel Admin");
            admin.setEmail("admin@hotel.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(Role.ADMIN);
            userRepository.save(admin);
        }

        if (roomRepository.count() == 0) {
            roomRepository.save(new Room(null, "101", "SINGLE", 79.99, "Cozy single room with city view", "", 1, true));
            roomRepository.save(new Room(null, "102", "DOUBLE", 119.99, "Comfortable double room", "", 2, true));
            roomRepository.save(new Room(null, "201", "DELUXE", 179.99, "Deluxe room with king bed and balcony", "", 2, true));
            roomRepository.save(new Room(null, "301", "SUITE", 299.99, "Luxury suite with living area", "", 4, true));
        }
    }
}
