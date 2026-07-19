import { configureStore } from "@reduxjs/toolkit"
import roomsReducer from "@/features/rooms/roomsSlice"
import reservationsReducer from "@/features/reservations/reservationsSlice"

export const store = configureStore({
  reducer: {
    rooms: roomsReducer,
    reservations: reservationsReducer,
  },
})