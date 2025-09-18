CREATE DATABASE IF NOT EXISTS pelist;

USE pelist; 

-- Tabla para almacenar usuarios
CREATE TABLE IF NOT EXISTS users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    user_name VARCHAR(150),
    user_email VARCHAR(100) NOT NULL,
    user_password VARCHAR(100) NOT NULL
);


-- Tabla para almacenar películas favoritas de los usuarios
CREATE TABLE IF NOT EXISTS movies (
    movie_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    year VARCHAR(10) NOT NULL,
    director VARCHAR(255),
    genre VARCHAR(100),
    imdb_id VARCHAR(20),
    poster_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    INDEX idx_user_movies (user_id),
    INDEX idx_title (title),
    INDEX idx_imdb_id (imdb_id)
);
