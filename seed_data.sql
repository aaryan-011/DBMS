-- Cinevo Luxury Cinema Sample / Testing Data
USE movie_booking;

-- 1. Cities
INSERT INTO cities (city_id, name, state) VALUES
(1, 'Mumbai', 'Maharashtra'),
(2, 'Bengaluru', 'Karnataka'),
(3, 'Delhi NCR', 'Delhi')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- 2. Theatres
INSERT INTO theatres (theatre_id, name, address, city_id) VALUES
(1, 'Cinevo Grand Luxe & IMAX Laser', 'Level 4, The Opus Pavilions, BKC Avenue, Mumbai 400051', 1),
(2, 'Cinevo Royale Dolby Cinema', 'High Street Palladium, Senapati Bapat Marg, Mumbai 400013', 1),
(3, 'Cinevo Horizon IMAX 70mm', '100 Feet Road, HAL 2nd Stage, Bengaluru 560038', 2)
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- 3. Screens
INSERT INTO screens (screen_id, theatre_id, name, total_seats) VALUES
(1, 1, 'Audi 1 - Grand IMAX', 48),
(2, 1, 'Audi 2 - SoundStage', 48),
(3, 2, 'Audi 1 - Dolby Cinema', 48),
(4, 3, 'Audi 1 - Horizon IMAX', 48)
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- 4. Seats for Screen 1 (4 rows: A, B [vip], C [premium], D [regular], 12 seats per row = 48)
INSERT IGNORE INTO seats (screen_id, row_label, seat_number, seat_type) VALUES
-- VIP Recliners Row A
(1, 'A', 1, 'recliner'), (1, 'A', 2, 'recliner'), (1, 'A', 3, 'recliner'), (1, 'A', 4, 'recliner'),
(1, 'A', 5, 'recliner'), (1, 'A', 6, 'recliner'), (1, 'A', 7, 'recliner'), (1, 'A', 8, 'recliner'),
(1, 'A', 9, 'recliner'), (1, 'A', 10, 'recliner'), (1, 'A', 11, 'recliner'), (1, 'A', 12, 'recliner'),
-- VIP Recliners Row B
(1, 'B', 1, 'recliner'), (1, 'B', 2, 'recliner'), (1, 'B', 3, 'recliner'), (1, 'B', 4, 'recliner'),
(1, 'B', 5, 'recliner'), (1, 'B', 6, 'recliner'), (1, 'B', 7, 'recliner'), (1, 'B', 8, 'recliner'),
(1, 'B', 9, 'recliner'), (1, 'B', 10, 'recliner'), (1, 'B', 11, 'recliner'), (1, 'B', 12, 'recliner'),
-- Premium Row C
(1, 'C', 1, 'premium'), (1, 'C', 2, 'premium'), (1, 'C', 3, 'premium'), (1, 'C', 4, 'premium'),
(1, 'C', 5, 'premium'), (1, 'C', 6, 'premium'), (1, 'C', 7, 'premium'), (1, 'C', 8, 'premium'),
(1, 'C', 9, 'premium'), (1, 'C', 10, 'premium'), (1, 'C', 11, 'premium'), (1, 'C', 12, 'premium'),
-- Regular Row D
(1, 'D', 1, 'regular'), (1, 'D', 2, 'regular'), (1, 'D', 3, 'regular'), (1, 'D', 4, 'regular'),
(1, 'D', 5, 'regular'), (1, 'D', 6, 'regular'), (1, 'D', 7, 'regular'), (1, 'D', 8, 'regular'),
(1, 'D', 9, 'regular'), (1, 'D', 10, 'regular'), (1, 'D', 11, 'regular'), (1, 'D', 12, 'regular');

-- 5. Genres
INSERT INTO genres (genre_id, name) VALUES
(1, 'Sci-Fi'),
(2, 'Adventure'),
(3, 'Drama'),
(4, 'Cyberpunk'),
(5, 'Action'),
(6, 'Thriller')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- 6. Movies
INSERT INTO movies (movie_id, title, description, duration_min, language, certificate, release_date, poster_url) VALUES
(1, 'Aetherium: The Last Frontier', 'When a mysterious crystalline anomaly awakens in the asteroid belt of Saturn, Dr. Elena Vance leads an expedition across uncharted spatial currents.', 164, 'English', 'PG-13', '2026-10-18', 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800'),
(2, 'Neon Mirage: Sector 7', 'In rain-drenched Neo-Kyoto 2099, an unlicensed neural archivist uncovers a conspiratorial protocol that erases corporate whistleblowers.', 142, 'English', 'R', '2026-10-22', 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800'),
(3, 'The Clockwork Symphony', 'Set during the Victorian mechanical enlightenment, an orphaned horologist constructs a grand musical automaton whose harmonics alter human emotions.', 135, 'English', 'PG-13', '2026-10-15', 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800'),
(4, 'Veloce: Formula Monaco', 'The electrifying true rivalry of the 1994 Monaco Grand Prix, chronicling two drivers pushing engineering, downforce, and grit past breaking point.', 128, 'English', 'PG-13', '2026-10-24', 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800')
ON DUPLICATE KEY UPDATE title=VALUES(title);

-- Movie Genres Junction
INSERT IGNORE INTO movie_genres (movie_id, genre_id) VALUES
(1, 1), (1, 2), (1, 3),
(2, 4), (2, 5), (2, 6),
(3, 3), (3, 2),
(4, 5), (4, 3);

-- 7. Shows (Today and upcoming)
INSERT INTO shows (show_id, movie_id, screen_id, start_time, end_time, base_price) VALUES
(1, 1, 1, DATE_ADD(NOW(), INTERVAL 2 HOUR), DATE_ADD(NOW(), INTERVAL 5 HOUR), 320.00),
(2, 1, 1, DATE_ADD(NOW(), INTERVAL 7 HOUR), DATE_ADD(NOW(), INTERVAL 10 HOUR), 350.00),
(3, 2, 1, DATE_ADD(NOW(), INTERVAL 12 HOUR), DATE_ADD(NOW(), INTERVAL 15 HOUR), 300.00)
ON DUPLICATE KEY UPDATE base_price=VALUES(base_price);

-- 8. ShowSeats for Show 1 (Auto-populate from Screen 1 seats)
INSERT IGNORE INTO show_seats (show_id, seat_id, status, price)
SELECT 1, seat_id, 'available', 
  CASE seat_type
    WHEN 'recliner' THEN 450.00
    WHEN 'premium' THEN 350.00
    ELSE 250.00
  END
FROM seats WHERE screen_id = 1;

-- ShowSeats for Show 2
INSERT IGNORE INTO show_seats (show_id, seat_id, status, price)
SELECT 2, seat_id, 'available', 
  CASE seat_type
    WHEN 'recliner' THEN 480.00
    WHEN 'premium' THEN 380.00
    ELSE 280.00
  END
FROM seats WHERE screen_id = 1;
