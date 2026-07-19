import { createSlice } from "@reduxjs/toolkit"
import { mockRooms } from "@/data/rooms"

const roomsSlice = createSlice({
  name: "rooms",
  initialState: {
    list: mockRooms,
  },
  reducers: {
    updateRoomStatus: (state, action) => {
      const { roomId, status } = action.payload
      const room = state.list.find((r) => r.id === roomId)
      if (room) {
        room.status = status
      }
    },
    // ye reservations se call hoga - room number se dhoond ke status set karo
    updateRoomStatusByNumber: (state, action) => {
      const { roomNumber, status } = action.payload
      const room = state.list.find((r) => r.number === roomNumber)
      if (room) {
        room.status = status
      }
    },
  },
})

export const { updateRoomStatus, updateRoomStatusByNumber } = roomsSlice.actions
export default roomsSlice.reducer