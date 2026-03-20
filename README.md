# Hotel Booking Backend API

## Project Overview

The **Hotel Booking Backend API** is a web-based application that allows users to register, view available hotel rooms, and book rooms online.
This project is developed using **Python Flask** for the backend and **MySQL** for database management.

The system provides REST APIs that can be tested using tools like Postman and can later be connected to a frontend interface.

This project demonstrates backend development concepts such as API creation, database integration, and CRUD operations.

---

## Features

* User Registration
* Add Hotel Rooms
* View Available Rooms
* Book a Room
* Store booking details in database
* RESTful API endpoints for communication

---

## Technologies Used

Backend:

* Python
* Flask

Database:

* MySQL

API Testing:

* Postman

Development Tools:

* Visual Studio Code
* MySQL Workbench

---

## Project Structure

```
hotel_booking_api
│
├── app.py
├── config.py
└── README.md
```

---

## Database Setup

Create a database in MySQL:

```sql
CREATE DATABASE hotel_booking;
USE hotel_booking;
```

Create the required tables:

### Users Table

```sql
CREATE TABLE users(
id INT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(100),
email VARCHAR(100),
password VARCHAR(100)
);
```

### Rooms Table

```sql
CREATE TABLE rooms(
id INT AUTO_INCREMENT PRIMARY KEY,
room_type VARCHAR(50),
price INT,
available BOOLEAN
);
```

### Bookings Table

```sql
CREATE TABLE bookings(
id INT AUTO_INCREMENT PRIMARY KEY,
user_id INT,
room_id INT,
check_in DATE,
check_out DATE
);
```

---

## Installation and Setup

1. Clone the repository

```
git clone https://github.com/ekshitha-bit/PRODIGY_BWD_05
```

2. Navigate to the project folder

```
cd hotel-booking-api
```

3. Install required Python libraries

```
pip install flask flask-mysqldb flask-cors
```

4. Configure database connection in `config.py`

Example:

```
MYSQL_HOST = "localhost"
MYSQL_USER = "root"
MYSQL_PASSWORD = "mysql123"
MYSQL_DB = "hotel_booking"
```

5. Run the application

```
python app.py
```

The server will start at:

```
http://127.0.0.1:5000
```

---

## API Endpoints

### Register User

POST `/register`

Example Request Body:

```
{
"name":"John",
"email":"john@gmail.com",
"password":"1234"
}
```

---

### Add Room

POST `/rooms`

Example Request Body:

```
{
"room_type":"Deluxe",
"price":2000,
"available":true
}
```

---

### Get All Rooms

GET `/rooms`

Returns a list of available rooms.

---

### Book Room

POST `/book`

Example Request Body:

```
{
"user_id":1,
"room_id":1,
"check_in":"2026-04-01",
"check_out":"2026-04-05"
}
```

---

## Testing the API

Use Postman to test the API endpoints.

Example:

```
GET http://127.0.0.1:5000
```

Expected response:

```
Hotel Booking API Running
```

---

## Future Improvements

* Add user authentication (JWT)
* Add room availability search
* Create a frontend interface
* Add booking history feature

---


## Project Screenshot

![Hotel Booking System](screenshots/homepage.png)
![Hotel Booking System](screenshots/pricing.png)
![Hotel Booking System](screenshots/vscode.png)

---

## Author
Ekshithaa Devi BS

