-- phpMyAdmin SQL Dump
-- Student Portal Database Schema

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

-- --------------------------------------------------------
-- Database: `student_hub`
-- --------------------------------------------------------
CREATE DATABASE IF NOT EXISTS `student_hub` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `student_hub`;

-- --------------------------------------------------------
-- Table structure for table `students`
-- --------------------------------------------------------
CREATE TABLE `students` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `firstName` varchar(100) NOT NULL,
  `lastName` varchar(100) NOT NULL,
  `email` varchar(255) NOT NULL UNIQUE,
  `major` varchar(255) DEFAULT NULL,
  `year` int(11) DEFAULT 1,
  `gpa` decimal(3,2) DEFAULT 0.00,
  `avatar` varchar(10) DEFAULT NULL,
  `password` varchar(255) DEFAULT 'password123',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------
-- Table structure for table `courses`
-- --------------------------------------------------------
CREATE TABLE `courses` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `code` varchar(20) NOT NULL UNIQUE,
  `name` varchar(255) NOT NULL,
  `instructor` varchar(255) DEFAULT NULL,
  `credits` int(11) DEFAULT 3,
  `capacity` int(11) DEFAULT 30,
  `enrolled` int(11) DEFAULT 0,
  `department` varchar(100) DEFAULT NULL,
  `schedule` varchar(100) DEFAULT NULL,
  `description` text DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------
-- Table structure for table `enrollments`
-- --------------------------------------------------------
CREATE TABLE `enrollments` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `studentId` int(11) NOT NULL,
  `courseId` int(11) NOT NULL,
  `enrolledDate` date NOT NULL,
  `grade` varchar(10) DEFAULT 'N/A',
  `status` enum('active','completed','dropped') DEFAULT 'active',
  PRIMARY KEY (`id`),
  FOREIGN KEY (`studentId`) REFERENCES `students` (`id`) ON DELETE CASCADE,
  FOREIGN KEY (`courseId`) REFERENCES `courses` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Dumping data for table `students`
-- --------------------------------------------------------
INSERT INTO `students` (`id`, `firstName`, `lastName`, `email`, `major`, `year`, `gpa`, `avatar`, `password`) VALUES
(1, 'Ava', 'Martinez', 'ava.martinez@university.edu', 'Computer Science', 3, 1.25, 'AM', 'password123'),
(2, 'Liam', 'Chen', 'liam.chen@university.edu', 'Data Science', 2, 1.50, 'LC', 'password123'),
(3, 'Sofia', 'Patel', 'sofia.patel@university.edu', 'Electrical Engineering', 4, 1.15, 'SP', 'password123'),
(4, 'Noah', 'Williams', 'noah.williams@university.edu', 'Mathematics', 1, 2.00, 'NW', 'password123'),
(5, 'Emma', 'Johnson', 'emma.johnson@university.edu', 'Computer Science', 2, 1.75, 'EJ', 'password123'),
(6, 'James', 'Kim', 'james.kim@university.edu', 'Physics', 3, 1.80, 'JK', 'password123'),
(7, 'Olivia', 'Brown', 'olivia.brown@university.edu', 'Data Science', 4, 1.10, 'OB', 'password123'),
(8, 'Ethan', 'Davis', 'ethan.davis@university.edu', 'Computer Science', 1, 2.25, 'ED', 'password123'),
(9, 'John', 'Doe', 'john.doe@university.edu', 'Computer Science', 1, 0.00, 'JD', 'password123'),
(10, 'Sarah', 'Connor', 'sarah.connor@university.edu', 'Robotics', 2, 0.00, 'SC', 'password123');

-- --------------------------------------------------------
-- Dumping data for table `courses`
-- --------------------------------------------------------
INSERT INTO `courses` (`id`, `code`, `name`, `instructor`, `credits`, `capacity`, `enrolled`, `department`, `schedule`, `description`) VALUES
(1, 'CS301', 'Advanced Algorithms', 'Dr. Sarah Mitchell', 4, 35, 28, 'Computer Science', 'Mon/Wed 10:00-11:30', 'Study of advanced algorithm design and analysis techniques.'),
(2, 'DS201', 'Machine Learning Fundamentals', 'Prof. Alan Torres', 3, 40, 38, 'Data Science', 'Tue/Thu 14:00-15:30', 'Introduction to supervised and unsupervised learning.'),
(3, 'EE401', 'Digital Signal Processing', 'Dr. Lisa Wang', 4, 30, 22, 'Electrical Engineering', 'Mon/Wed/Fri 09:00-10:00', 'Theory and application of digital signal processing.'),
(4, 'MTH202', 'Linear Algebra', 'Prof. Robert Hayes', 3, 45, 41, 'Mathematics', 'Tue/Thu 11:00-12:30', 'Vector spaces, linear transformations, and applications.'),
(5, 'CS205', 'Web Development', 'Dr. Kevin Park', 3, 40, 36, 'Computer Science', 'Wed/Fri 13:00-14:30', 'Full-stack web development using modern frameworks.'),
(6, 'PHY301', 'Quantum Mechanics', 'Prof. Maria Lopez', 4, 25, 18, 'Physics', 'Mon/Wed 15:00-16:30', 'Introduction to quantum mechanics.');

-- --------------------------------------------------------
-- Dumping data for table `enrollments`
-- --------------------------------------------------------
INSERT INTO `enrollments` (`id`, `studentId`, `courseId`, `enrolledDate`, `grade`, `status`) VALUES
(1, 1, 1, '2026-01-15', '1', 'active'),
(2, 1, 5, '2026-01-15', '1.25', 'active'),
(3, 2, 2, '2026-01-16', '1.75', 'active'),
(4, 2, 4, '2026-01-16', '1', 'active'),
(5, 3, 3, '2026-01-14', '1', 'active'),
(6, 3, 1, '2026-01-14', '1.25', 'active'),
(7, 4, 4, '2026-01-17', '2', 'active'),
(8, 5, 1, '2026-01-15', '1.75', 'active'),
(9, 6, 6, '2026-01-18', '1.5', 'active'),
(10, 7, 2, '2026-01-14', '1', 'active'),
(11, 10, 1, '2026-04-08', 'N/A', 'active');

COMMIT;
