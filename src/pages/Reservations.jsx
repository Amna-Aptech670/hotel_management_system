import { useSelector, useDispatch } from "react-redux"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { updateRoomStatusByNumber } from "@/features/rooms/roomsSlice"
import { checkInReservation, checkOutReservation } from "@/features/reservations/reservationsSlice"



const statusColor = {
  confirmed: "bg-yellow-100 text-yellow-800",
  "checked-in": "bg-blue-100 text-blue-800",
  "checked-out": "bg-gray-100 text-gray-800",
}

const Reservations = () => {
  const reservations = useSelector((state) => state.reservations.list)
  const dispatch = useDispatch()

  const handleCheckIn = (res) => {
    dispatch(checkInReservation(res.id))
    // room ko bhi occupied kar do, yehi wo cross-page sync hai jo useState se nahi ho pata tha
    dispatch(updateRoomStatusByNumber({ roomNumber: res.roomNumber, status: "occupied" }))
  }

  const handleCheckOut = (res) => {
    dispatch(checkOutReservation(res.id))
    dispatch(updateRoomStatusByNumber({ roomNumber: res.roomNumber, status: "cleaning" }))
  }

  return (
    <div className="space-y-4">
      {reservations.map((res) => (
        <Card key={res.id}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-base font-semibold">
              {res.guestName} — Room {res.roomNumber}
            </CardTitle>
            <Badge className={statusColor[res.status]}>{res.status}</Badge>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {res.checkIn} to {res.checkOut}
            </p>

            <div className="space-x-2">
              {res.status === "confirmed" && (
                <Button size="sm" onClick={() => handleCheckIn(res)}>
                  Check In
                </Button>
              )}
              {res.status === "checked-in" && (
                <Button size="sm" variant="secondary" onClick={() => handleCheckOut(res)}>
                  Check Out
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export default Reservations