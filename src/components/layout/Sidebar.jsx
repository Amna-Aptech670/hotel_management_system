import { NavLink } from "react-router-dom"
import {LayoutDashboard, BedDouble, CalendarCheck, Receipt, Wrench, MessageSquare,} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/rooms", label: "Rooms", icon: BedDouble },
  { to: "/reservations", label: "Reservations", icon: CalendarCheck },
//   { to: "/billing", label: "Billing", icon: Receipt },
//   { to: "/housekeeping", label: "Housekeeping", icon: Wrench },
//   { to: "/feedback", label: "Feedback", icon: MessageSquare },
]

const Sidebar = () => {
  return (
    <aside className="w-64 shrink-0 border-r bg-sidebar text-sidebar-foreground h-screen sticky top-0 flex flex-col">
      <div className="h-16 flex items-center px-6 border-b">
        <span className="font-semibold text-lg">LuxuryStay</span>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to} to={to} end={to === "/"} className={({ isActive }) => 
                cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground")}>
            <Icon className="h-4 w-4" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar