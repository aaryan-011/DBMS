package com.moviebooking.repository;

import com.moviebooking.model.Screen;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ScreenRepository extends JpaRepository<Screen, Integer> {

    List<Screen> findByTheatreTheatreId(Integer theatreId);
}
