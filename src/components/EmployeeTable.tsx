import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Mail, Phone } from "lucide-react";
import React from "react";
import type { Employee } from "../types";

interface EmployeeTableProps {
  employees: Employee[];
  loading: boolean;
}

export const EmployeeTable: React.FC<EmployeeTableProps> = ({
  employees,
  loading,
}) => {
  if (loading && employees.length === 0) {
    return (
      <div className='w-full space-y-3 p-4'>
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className='flex items-center space-x-4'>
            <div className='h-12 w-12 rounded-full bg-slate-200 animate-pulse' />
            <div className='space-y-2'>
              <div className='h-4 w-[250px] bg-slate-200 animate-pulse rounded' />
              <div className='h-4 w-[200px] bg-slate-200 animate-pulse rounded' />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className='rounded-md border bg-card shadow-sm overflow-hidden text-card-foreground'>
      <Table>
        <TableHeader className='bg-muted/50'>
          <TableRow>
            <TableHead className='w-[300px]'>Employee</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>Location</TableHead>
            <TableHead className='hidden md:table-cell'>Phone</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {employees.map((employee) => (
            <TableRow
              key={employee.login.uuid}
              className='group hover:bg-muted/50'
            >
              <TableCell className='font-medium'>
                <div className='flex items-center gap-3'>
                  <div className='relative'>
                    <Avatar>
                      <AvatarImage
                        src={employee.picture.medium}
                        alt={employee.name.first}
                      />
                      <AvatarFallback>
                        {employee.name.first[0]}
                        {employee.name.last[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className='absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ring-background'></div>
                  </div>
                  <div className='flex flex-col'>
                    <span className='text-foreground group-hover:text-primary transition-colors'>
                      {employee.name.first} {employee.name.last}
                    </span>
                    <span className='text-xs text-muted-foreground'>
                      ID: {employee.login.uuid.split("-")[0]}
                    </span>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <div className='flex flex-col gap-1'>
                  <div className='flex items-center gap-2 text-muted-foreground'>
                    <Mail className='h-3.5 w-3.5' />
                    <span className='truncate max-w-[200px]'>
                      {employee.email}
                    </span>
                  </div>
                  <div className='flex items-center gap-2 text-muted-foreground md:hidden'>
                    <Phone className='h-3.5 w-3.5' />
                    <span>{employee.phone}</span>
                  </div>
                </div>
              </TableCell>
              <TableCell className='text-muted-foreground'>
                {employee.location.city}, {employee.location.country}
              </TableCell>
              <TableCell className='hidden md:table-cell text-muted-foreground'>
                {employee.phone}
              </TableCell>
            </TableRow>
          ))}
          {employees.length === 0 && !loading && (
            <TableRow>
              <TableCell colSpan={4} className='h-24 text-center'>
                No results found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};
