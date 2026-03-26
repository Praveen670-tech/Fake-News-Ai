package com.fake.news.backend_springboot.Repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.fake.news.backend_springboot.Entity.UserProfile;
import com.fake.news.backend_springboot.Entity.User;

@Repository
public interface UserProfileRepository extends JpaRepository<UserProfile, Long> {

    // Find user profile by User entity
    Optional<UserProfile> findByUser(User user);

    // Find user profile by user id
    Optional<UserProfile> findByUser_Id(Long userId);

    // Check profile exists for user
    boolean existsByUser(User user);
}
