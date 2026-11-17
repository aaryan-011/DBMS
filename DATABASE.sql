-- Movie Ticket Booking System: schema (MySQL 8 / InnoDB)
-- Tables are ordered so every foreign key points to a table created earlier.

CREATE DATABASE IF NOT EXISTS movie_booking;
USE movie_booking;

-- ---------------------------------------------------------------
-- Users
-- ---------------------------------------------------------------
CREATE TABLE users (
    user_id        INT AUTO_INCREMENT PRIMARY KEY,
    name           VARCHAR(100) NOT NULL,
    email          VARCHAR(150) NOT NULL UNIQUE,
    phone          VARCHAR(15)  UNIQUE,
    password_hash  VARCHAR(255) NOT NULL,
    created_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------------------------------------------------------------
-- Cities
-- ---------------------------------------------------------------
CREATE TABLE cities (
    city_id  INT AUTO_INCREMENT PRIMARY KEY,
    name     VARCHAR(100) NOT NULL,
    state    VARCHAR(100) NOT NULL,
    UNIQUE (name, state)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------
-- Theatres (each belongs to one city)
-- ---------------------------------------------------------------
CREATE TABLE theatres (
    theatre_id  INT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(150) NOT NULL,
    address     VARCHAR(255) NOT NULL,
    city_id     INT NOT NULL,
    FOREIGN KEY (city_id) REFERENCES cities(city_id)
        ON UPDATE CASCADE ON DELETE RESTRICT,
    INDEX idx_theatres_city (city_id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------
-- Screens (each belongs to one theatre)
-- ---------------------------------------------------------------
CREATE TABLE screens (
    screen_id    INT AUTO_INCREMENT PRIMARY KEY,
    theatre_id   INT NOT NULL,
    name         VARCHAR(50) NOT NULL,          -- e.g. 'Screen 1', 'IMAX'
    total_seats  INT NOT NULL CHECK (total_seats > 0),
    FOREIGN KEY (theatre_id) REFERENCES theatres(theatre_id)
        ON UPDATE CASCADE ON DELETE CASCADE,
    UNIQUE (theatre_id, name)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------
-- Seats (physical seats in a screen)
-- ---------------------------------------------------------------
CREATE TABLE seats (
    seat_id      INT AUTO_INCREMENT PRIMARY KEY,
    screen_id    INT NOT NULL,
    row_label    VARCHAR(3) NOT NULL,           -- 'A', 'B', ... 'AA'
    seat_number  INT NOT NULL,
    seat_type    ENUM('regular', 'premium', 'recliner') NOT NULL DEFAULT 'regular',
    FOREIGN KEY (screen_id) REFERENCES screens(screen_id)
        ON UPDATE CASCADE ON DELETE CASCADE,
    UNIQUE (screen_id, row_label, seat_number)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------
-- Movies
-- ---------------------------------------------------------------
CREATE TABLE movies (
    movie_id      INT AUTO_INCREMENT PRIMARY KEY,
    title         VARCHAR(200) NOT NULL,
    description   TEXT,
    duration_min  INT NOT NULL CHECK (duration_min > 0),
    language      VARCHAR(50) NOT NULL,
    certificate   VARCHAR(5),                   -- U, UA, A, etc.
    release_date  DATE,
    poster_url    VARCHAR(500),
    INDEX idx_movies_title (title)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------
-- Genres + junction table (Movie M:N Genre)
-- ---------------------------------------------------------------
CREATE TABLE genres (
    genre_id  INT AUTO_INCREMENT PRIMARY KEY,
    name      VARCHAR(50) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE movie_genres (
    movie_id  INT NOT NULL,
    genre_id  INT NOT NULL,
    PRIMARY KEY (movie_id, genre_id),
    FOREIGN KEY (movie_id) REFERENCES movies(movie_id)
        ON UPDATE CASCADE ON DELETE CASCADE,
    FOREIGN KEY (genre_id) REFERENCES genres(genre_id)
        ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------------------------------------------------------------
-- Shows (a movie playing on a screen at a time)
-- Named "shows" because SHOW is a reserved word in MySQL.
-- ---------------------------------------------------------------
CREATE TABLE shows (
    show_id     INT AUTO_INCREMENT PRIMARY KEY,
    movie_id    INT NOT NULL,
    screen_id   INT NOT NULL,
    start_time  DATETIME NOT NULL,
    end_time    DATETIME NOT NULL,
    base_price  DECIMAL(8,2) NOT NULL CHECK (base_price >= 0),
    FOREIGN KEY (movie_id) REFERENCES movies(movie_id)
        ON UPDATE CASCADE ON DELETE RESTRICT,
    FOREIGN KEY (screen_id) REFERENCES screens(screen_id)
        ON UPDATE CASCADE ON DELETE RESTRICT,
    CHECK (end_time > start_time),
    UNIQUE (screen_id, start_time),             -- one show per screen per start time
    INDEX idx_shows_movie_time (movie_id, start_time)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------
-- ShowSeats (availability + price of each seat for one show)
-- The UNIQUE (show_id, seat_id) constraint is the first line of
-- defence against two rows existing for the same seat and show.
-- ---------------------------------------------------------------
CREATE TABLE show_seats (
    show_seat_id  INT AUTO_INCREMENT PRIMARY KEY,
    show_id       INT NOT NULL,
    seat_id       INT NOT NULL,
    status        ENUM('available', 'locked', 'booked') NOT NULL DEFAULT 'available',
    price         DECIMAL(8,2) NOT NULL CHECK (price >= 0),
    locked_until  DATETIME NULL,                -- when a temporary lock expires
    FOREIGN KEY (show_id) REFERENCES shows(show_id)
        ON UPDATE CASCADE ON DELETE CASCADE,
    FOREIGN KEY (seat_id) REFERENCES seats(seat_id)
        ON UPDATE CASCADE ON DELETE RESTRICT,
    UNIQUE (show_id, seat_id),
    INDEX idx_show_seats_status (show_id, status)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------
-- Bookings
-- ---------------------------------------------------------------
CREATE TABLE bookings (
    booking_id    INT AUTO_INCREMENT PRIMARY KEY,
    user_id       INT NOT NULL,
    show_id       INT NOT NULL,
    total_amount  DECIMAL(10,2) NOT NULL CHECK (total_amount >= 0),
    status        ENUM('pending', 'confirmed', 'cancelled') NOT NULL DEFAULT 'pending',
    created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id)
        ON UPDATE CASCADE ON DELETE RESTRICT,
    FOREIGN KEY (show_id) REFERENCES shows(show_id)
        ON UPDATE CASCADE ON DELETE RESTRICT,
    INDEX idx_bookings_user (user_id),
    INDEX idx_bookings_show (show_id)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------
-- BookingSeats (Booking M:N ShowSeat)
-- When a booking is cancelled, delete its rows here and set the
-- matching show_seats.status back to 'available'.
-- ---------------------------------------------------------------
CREATE TABLE booking_seats (
    booking_id    INT NOT NULL,
    show_seat_id  INT NOT NULL,
    PRIMARY KEY (booking_id, show_seat_id),
    FOREIGN KEY (booking_id) REFERENCES bookings(booking_id)
        ON UPDATE CASCADE ON DELETE CASCADE,
    FOREIGN KEY (show_seat_id) REFERENCES show_seats(show_seat_id)
        ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ---------------------------------------------------------------
-- Payments (a booking can have several attempts, so no UNIQUE on booking_id)
-- ---------------------------------------------------------------
CREATE TABLE payments (
    payment_id       INT AUTO_INCREMENT PRIMARY KEY,
    booking_id       INT NOT NULL,
    method           ENUM('upi', 'card', 'netbanking', 'wallet') NOT NULL,
    amount           DECIMAL(10,2) NOT NULL CHECK (amount >= 0),
    status           ENUM('initiated', 'success', 'failed', 'refunded') NOT NULL DEFAULT 'initiated',
    transaction_ref  VARCHAR(100) UNIQUE,
    paid_at          DATETIME NULL,
    created_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(booking_id)
        ON UPDATE CASCADE ON DELETE RESTRICT,
    INDEX idx_payments_booking (booking_id)
) ENGINE=InnoDB;

show tables;
