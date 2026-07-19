import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { BedDouble, CalendarCheck, Wrench, Receipt } from "lucide-react"

const stats = [
  { label: "Occupied Rooms", value: "42 / 60", icon: BedDouble },
  { label: "Today's Check-ins", value: "8", icon: CalendarCheck },
  { label: "Pending Maintenance", value: "3", icon: Wrench },
  { label: "Revenue Today", value: "$5,240", icon: Receipt },
]

const Dashboard = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map(({ label, value, icon: Icon }) => (
        <Card key={label}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {label}
            </CardTitle>
            <Icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

export default Dashboard