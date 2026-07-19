import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { mockRooms } from "@/data/rooms"

const statusColor = {
  available: "bg-green-100 text-green-800 hover:bg-green-200",
  occupied: "bg-blue-100 text-blue-800 hover:bg-blue-200",
  cleaning: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200",
  maintenance: "bg-red-100 text-red-800 hover:bg-red-200",
}

const statusOptions = ["available", "occupied", "cleaning", "maintenance"]

const Rooms = () => {
  const [rooms, setRooms] = useState(mockRooms)
  const [search, setSearch] = useState("")
  const [bookings, setBookings] = useState([])

  // dialog ke liye state
  const [bookingRoom, setBookingRoom] = useState(null) // kis room ko book kar rahe hain
  const [guestName, setGuestName] = useState("")
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")

  const filteredRooms = rooms.filter((room) => room.number.includes(search))

  const handleStatusChange = (roomId, newStatus) => {
    setRooms((prev) =>
      prev.map((room) => {
        if (room.id !== roomId) return room
        return { ...room, status: newStatus }
      })
    )
  }

  const openBookingDialog = (room) => {
    setBookingRoom(room)
    // form fields reset kar do purani entry ka asar na rahe
    setGuestName("")
    setCheckIn("")
    setCheckOut("")
  }

  const handleBookingSubmit = () => {
    if (!guestName || !checkIn || !checkOut) {
      alert("Please fill all fields")
      return
    }

    const newBooking = {
      id: Date.now(),
      roomId: bookingRoom.id,
      roomNumber: bookingRoom.number,
      guestName,
      checkIn,
      checkOut,
    }

    setBookings((prev) => [...prev, newBooking])
    handleStatusChange(bookingRoom.id, "occupied")
    setBookingRoom(null) // dialog band kar do
  }

  return (
    <div className="space-y-6">
      <Input
        placeholder="Search by room number..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredRooms.map((room) => (
          <Card key={room.id}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base font-semibold">
                Room {room.number}
              </CardTitle>

              <Select
                value={room.status}
                onValueChange={(value) => handleStatusChange(room.id, value)}
              >
                <SelectTrigger
                  className={
                    statusColor[room.status] +
                    " h-6 px-2 py-0 text-xs font-medium rounded-full border-0 w-auto gap-1 [&>svg]:h-3 [&>svg]:w-3"
                  }
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">{room.type}</p>
              <p className="text-lg font-bold">${room.price}/night</p>

              {room.status === "available" && (
                <Button
                  size="sm"
                  className="w-full"
                  onClick={() => openBookingDialog(room)}
                >
                  Book Room
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* booking dialog - jab bookingRoom set hota hai tab hi khulta hai */}
      <Dialog open={bookingRoom !== null} onOpenChange={() => setBookingRoom(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Book Room {bookingRoom?.number}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Guest Name</Label>
              <Input
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Enter guest name"
              />
            </div>

            <div className="space-y-2">
              <Label>Check-in Date</Label>
              <Input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Check-out Date</Label>
              <Input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>
          </div>

          <DialogFooter>
            <Button onClick={handleBookingSubmit}>Confirm Booking</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default Rooms