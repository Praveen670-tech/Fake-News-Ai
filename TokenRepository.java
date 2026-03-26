package com.fake.news.backend_springboot.Repository;

import com.fake.news.backend_springboot.Entity.Token;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface TokenRepository extends JpaRepository<Token, Long> {
    Optional<Token> findByToken(String token);
}
