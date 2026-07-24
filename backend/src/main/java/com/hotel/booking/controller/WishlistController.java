package com.hotel.booking.controller;

import com.hotel.booking.entity.User;
import com.hotel.booking.entity.Wishlist;
import com.hotel.booking.service.AuthUtil;
import com.hotel.booking.service.WishlistService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/wishlist")
@RequiredArgsConstructor
public class WishlistController {

    private final WishlistService wishlistService;
    private final AuthUtil authUtil;

    @GetMapping
    public ResponseEntity<List<Wishlist>> getMyWishlist() {
        User currentUser = authUtil.getCurrentUser();
        return ResponseEntity.ok(wishlistService.getUserWishlist(currentUser.getId()));
    }

    @PostMapping("/{roomId}")
    public ResponseEntity<Wishlist> addToWishlist(@PathVariable Long roomId) {
        User currentUser = authUtil.getCurrentUser();
        return ResponseEntity.ok(wishlistService.addToWishlist(currentUser.getId(), roomId));
    }

    @DeleteMapping("/{roomId}")
    public ResponseEntity<Map<String, String>> removeFromWishlist(@PathVariable Long roomId) {
        User currentUser = authUtil.getCurrentUser();
        wishlistService.removeFromWishlist(currentUser.getId(), roomId);
        return ResponseEntity.ok(Map.of("message", "Removed from wishlist"));
    }
}
