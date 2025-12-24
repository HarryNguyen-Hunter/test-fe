import { ModeToggle } from "@/components/mode-toggle";
import { Users } from "lucide-react";
import React from "react";
import { EmployeeCardList } from "../components/EmployeeCardList";
import { useInfiniteEmployees } from "../hooks/useInfiniteEmployees";

export const MobileDirectory: React.FC = () => {
  const { employees, loading, hasMore, loadMore, error } =
    useInfiniteEmployees();

  return (
    <div className='min-h-screen w-full bg-background transition-colors duration-300'>
      <div className='bg-card/80 px-5 py-6 shadow-sm sticky top-0 z-10 backdrop-blur-md border-b border-border'>
        <div className='flex items-center justify-between'>
            <div className='flex items-center gap-3'>
                <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground'>
                    <Users className='h-5 w-5' />
                </div>
                <div>
                    <h1 className='text-xl font-bold text-foreground'>
                    Mobile Directory
                    </h1>
                    <p className='text-xs text-muted-foreground font-medium'>
                    {employees.length} Employees Loaded
                    </p>
                </div>
            </div>
            <ModeToggle />
        </div>
      </div>

      <div className='px-4 py-6'>
        <EmployeeCardList
          employees={employees}
          loading={loading}
          hasMore={hasMore}
          onLoadMore={loadMore}
          error={error}
        />
      </div>
    </div>
  );
};
