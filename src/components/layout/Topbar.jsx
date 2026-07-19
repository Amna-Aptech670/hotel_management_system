import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router-dom"
import { useAuth } from "@/context/AuthContext"

const Topbar = ({ title }) => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const initials = user?.name?.slice(0, 2).toUpperCase()

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  return (
    <header className="h-16 border-b flex items-center justify-between px-6 sticky top-0 bg-background z-10">
      <h1 className="text-lg font-semibold">{title}</h1>
      <div className="flex items-center gap-3">
        <span className="text-sm text-muted-foreground capitalize">
          {user?.name} · {user?.role}
        </span>
        <Avatar>
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <Button variant="ghost" size="sm" onClick={handleLogout}>
          Logout
        </Button>
      </div>
    </header>
  )
}

export default Topbar