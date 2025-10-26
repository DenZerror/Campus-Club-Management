package com.examly.springapp.controller;

import com.examly.springapp.model.Club;
import com.examly.springapp.service.ClubService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(
  origins = {
    "https://8081-abfbedccdcedefeaacebfaecbcadfeccd.premiumproject.examly.io"
  }
)
@RestController
@RequestMapping("/api/clubs")
public class ClubController {

    private final ClubService clubService;

    public ClubController(ClubService clubService) {
        this.clubService = clubService;
    }

    @PostMapping("/addClub")
    public ResponseEntity<Club> addClub(@RequestBody Club club) {
        return ResponseEntity.ok(clubService.addClub(club));
    }

    @GetMapping("/allClubs")
    public ResponseEntity<List<Club>> getAllClubs() {
        return ResponseEntity.ok(clubService.getAllClubs());
    }

    //  Get clubs by category
    @GetMapping("/byCategory")
    public ResponseEntity<List<Club>> getClubsByCategory(@RequestParam String category) {
        return ResponseEntity.ok(clubService.getClubsByCategory(category));
    }

    // Get clubs sorted by member count (descending)
    @GetMapping("/sortedByMemberCount")
    public ResponseEntity<List<Club>> getClubsSortedByMemberCount() {
        return ResponseEntity.ok(clubService.getClubsSortedByMemberCount());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Club> getClubById(@PathVariable Long id) {
        return ResponseEntity.ok(clubService.getClubById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Club> updateClub(@PathVariable Long id, @RequestBody Club updatedClub) {
        return ResponseEntity.ok(clubService.updateClub(id, updatedClub));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteClub(@PathVariable Long id) {
        clubService.deleteClub(id);
        return ResponseEntity.ok().build();
    }
}
