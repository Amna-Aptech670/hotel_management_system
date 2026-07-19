import { Outlet, useLocation } from "react-router-dom"
import Sidebar from "./Sidebar"
import Topbar from "./Topbar"

const titles = {
  "/": "Dashboard",
  "/rooms": "Room Management",
  "/reservations": "Reservations",
  "/billing": "Billing & Invoicing",
  "/housekeeping": "Housekeeping",
  "/feedback": "Feedback",
}

const AppLayout = () => {
  const location = useLocation()
  const title = titles[location.pathname] ?? "LuxuryStay"

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 min-h-screen">
        <Topbar title={title} />
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AppLayout