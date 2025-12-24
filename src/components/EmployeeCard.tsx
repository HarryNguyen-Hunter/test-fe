import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Mail, MapPin, Phone } from "lucide-react";
import React from "react";
import type { Employee } from "../types";

// I didn't install Badge. I'll just use Tailwind classes for the "Employee" tag or similar.

interface EmployeeCardProps {
  employee: Employee;
  index?: number;
}

export const EmployeeCard: React.FC<EmployeeCardProps> = ({
  employee,
  index = 0,
}) => {
  return (
    <Card 
      className="group relative overflow-hidden transition-all hover:shadow-md hover:border-primary/50 active:scale-[0.99]"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <CardHeader className="flex flex-row items-center gap-4 pb-2">
        <div className="relative">
            <Avatar className="h-14 w-14 border-2 border-background ring-2 ring-muted group-hover:ring-primary/20 transition-all">
                <AvatarImage src={employee.picture.large} alt={employee.name.first} className="object-cover" />
                <AvatarFallback>{employee.name.first[0]}{employee.name.last[0]}</AvatarFallback>
            </Avatar>
            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 ring-2 ring-background"></span>
        </div>
        
        <div className="flex flex-col">
            <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
              {employee.name.first} {employee.name.last}
            </h3>
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Employee</span>
        </div>
      </CardHeader>
      
      <CardContent className="grid gap-3 pt-2">
        <div className="flex items-center gap-3 text-sm text-muted-foreground transition-colors group-hover:text-foreground">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary">
            <Mail className="h-4 w-4" />
          </div>
          <span className="truncate">{employee.email}</span>
        </div>
        
        <div className="flex items-center gap-3 text-sm text-muted-foreground transition-colors group-hover:text-foreground">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary">
            <Phone className="h-4 w-4" />
          </div>
          <span>{employee.phone}</span>
        </div>

        <div className="flex items-center gap-3 text-sm text-muted-foreground transition-colors group-hover:text-foreground">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary">
            <MapPin className="h-4 w-4" />
          </div>
          <span>{employee.location.city}, {employee.location.country}</span>
        </div>
      </CardContent>
    </Card>
  );
};
