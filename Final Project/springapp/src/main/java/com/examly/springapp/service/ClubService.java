package com.examly.springapp.service;

import com.examly.springapp.model.Club;
import com.examly.springapp.repository.ClubRepository;
import com.examly.springapp.exception.ClubNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.data.domain.Sort;

import java.util.List;

@Service
public class ClubService {

    private final ClubRepository clubRepository;

    public ClubService(ClubRepository clubRepository) {
        this.clubRepository = clubRepository;
    }

    public Club addClub(Club club) {
        return clubRepository.save(club);
    }

    public List<Club> getAllClubs() {
        return clubRepository.findAll();
    }

    // Fetch clubs by category
    public List<Club> getClubsByCategory(String category) {
        return clubRepository.findByCategory(category);
    }

    // Fetch clubs sorted by memberCount (descending)
    public List<Club> getClubsSortedByMemberCount() {
        return clubRepository.findAll(Sort.by(Sort.Direction.DESC, "memberCount"));
    }

    public Club getClubById(Long id) {
        return clubRepository.findById(id)
                .orElseThrow(() -> new ClubNotFoundException("Club not found with id: " + id));
    }

    public Club updateClub(Long id, Club updatedClub) {
        Club club = getClubById(id);

        club.setClubName(updatedClub.getClubName());
        club.setCategory(updatedClub.getCategory());
        club.setDescription(updatedClub.getDescription());
        club.setPresidentEmail(updatedClub.getPresidentEmail());
        club.setMemberCount(updatedClub.getMemberCount());
        club.setEstablishedDate(updatedClub.getEstablishedDate());
        club.setStatus(updatedClub.getStatus());

        return clubRepository.save(club);
    }

    public void deleteClub(Long id) {
        if (!clubRepository.existsById(id)) {
            throw new ClubNotFoundException("Club not found with id: " + id);
        }
        clubRepository.deleteById(id);
    }
}
