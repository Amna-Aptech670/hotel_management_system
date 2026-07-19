export const roomTypes = ["Standard", "Deluxe", "Suite", "Presidential"]

export const roomStatuses = ["available", "occupied", "cleaning", "maintenance"]

export const mockRooms = [
  { id: 1, number: "101", type: "Standard", price: 120, status: "available" },
  { id: 2, number: "102", type: "Standard", price: 120, status: "occupied" },
  { id: 3, number: "103", type: "Deluxe", price: 180, status: "cleaning" },
  { id: 4, number: "104", type: "Deluxe", price: 180, status: "available" },
  { id: 5, number: "201", type: "Suite", price: 320, status: "occupied" },
  { id: 6, number: "202", type: "Suite", price: 320, status: "maintenance" },
  { id: 7, number: "203", type: "Presidential", price: 650, status: "available" },
  { id: 8, number: "301", type: "Standard", price: 120, status: "cleaning" },
  { id: 9, number: "302", type: "Deluxe", price: 180, status: "occupied" },
  { id: 10, number: "303", type: "Suite", price: 320, status: "available" },
]