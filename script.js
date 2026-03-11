function saveBooking(){

let name=document.getElementById("name").value
let service=document.getElementById("service").value
let date=document.getElementById("date").value
let time=document.getElementById("time").value

let booking={
name:name,
service:service,
date:date,
time:time
}

let bookings=JSON.parse(localStorage.getItem("bookings")) || []

bookings.push(booking)

localStorage.setItem("bookings",JSON.stringify(bookings))

alert("Booking Successful!")

}