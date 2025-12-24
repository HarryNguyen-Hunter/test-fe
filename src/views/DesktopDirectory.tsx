import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Users } from "lucide-react";
import React from "react";
import { EmployeeTable } from "../components/EmployeeTable";
import { usePaginatedEmployees } from "../hooks/usePaginatedEmployees";

export const DesktopDirectory: React.FC = () => {
  const { employees, loading, page, goToNextPage, goToPreviousPage } =
    usePaginatedEmployees();

  return (
    <div className='min-h-screen w-full bg-background p-8 transition-colors duration-300'>
      <div className='mx-auto max-w-7xl'>
        <header className='mb-8 flex items-end justify-between'>
          <div className='flex items-center gap-4'>
            <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20'>
              <Users className='h-6 w-6' />
            </div>
            <div>
              <h1 className='text-3xl font-bold text-foreground tracking-tight'>
                Employee Directory
              </h1>
              <p className='text-muted-foreground mt-1'>
                Manage and view your team members
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className='flex items-center gap-2 rounded-xl bg-card border border-border p-1.5 shadow-sm'>
                <Button
                variant="ghost"
                size="icon"
                onClick={goToPreviousPage}
                disabled={page === 1 || loading}
                className='h-9 w-9 text-muted-foreground hover:text-foreground disabled:opacity-30'
                aria-label='Previous Page'
                >
                <ChevronLeft className='h-5 w-5' />
                </Button>
                <div className='min-w-[80px] text-center'>
                <span className='text-sm font-semibold text-foreground'>
                    Page {page}
                </span>
                </div>
                <Button
                variant="ghost"
                size="icon"
                onClick={goToNextPage}
                disabled={loading}
                className='h-9 w-9 text-muted-foreground hover:text-foreground disabled:opacity-50'
                aria-label='Next Page'
                >
                <ChevronRight className='h-5 w-5' />
                </Button>
            </div>
            <ModeToggle />
          </div>
        </header>

        <EmployeeTable employees={employees} loading={loading} />
      </div>
    </div>
  );
};
