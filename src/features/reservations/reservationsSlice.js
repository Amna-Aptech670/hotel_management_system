import { mockReservations } from "@/data/reservations"
import { createSlice } from "@reduxjs/toolkit"


const reservationsSlice = createSlice({
  name: "reservations",
  initialState: {
    list: mockReservations,
  },
  reducers: {
    checkInReservation: (state, action) => {
      const id = action.payload
      const res = state.list.find((r) => r.id === id)
      if (res) {
        res.status = "checked-in"
      }
    },
    checkOutReservation: (state, action) => {
      const id = action.payload
      const res = state.list.find((r) => r.id === id)
      if (res) {
        res.status = "checked-out"
      }
    },
  },
})

export const { checkInReservation, checkOutReservation } = reservationsSlice.actions
export default reservationsSlice.reducer