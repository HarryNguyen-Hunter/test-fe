import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle } from "lucide-react";
import React from "react";
import { Virtuoso } from "react-virtuoso";
import type { Employee } from "../types";
import { EmployeeCard } from "./EmployeeCard";

interface EmployeeCardListProps {
  employees: Employee[];
  loading: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  error?: string | null;
}

export const EmployeeCardList: React.FC<EmployeeCardListProps> = ({
  employees,
  loading,
  hasMore,
  onLoadMore,
  error,
}) => {
  const Footer = () => {
    return (
      <div className='flex flex-col gap-4 py-4 pb-20'>
        {loading && (
          <>
            <div className='flex items-center space-x-4 bg-card p-5 rounded-2xl border border-border'>
              <Skeleton className='h-12 w-12 rounded-full' />
              <div className='space-y-2'>
                <Skeleton className='h-4 w-[200px]' />
                <Skeleton className='h-4 w-[150px]' />
              </div>
            </div>
            <div className='flex items-center space-x-4 bg-card p-5 rounded-2xl border border-border'>
              <Skeleton className='h-12 w-12 rounded-full' />
              <div className='space-y-2'>
                <Skeleton className='h-4 w-[200px]' />
                <Skeleton className='h-4 w-[150px]' />
              </div>
            </div>
          </>
        )}

        {error && (
          <Alert variant='destructive' className='my-4'>
            <AlertCircle className='h-4 w-4' />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription className='flex flex-col gap-2'>
              <p>{error}</p>
              <Button
                variant='outline'
                size='sm'
                onClick={onLoadMore}
                className='w-fit border-destructive/50 text-destructive hover:bg-destructive/10'
              >
                Try Again
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {!hasMore && employees.length > 0 && !loading && (
          <div className='text-center text-sm text-muted-foreground py-4'>
            You've reached the end of the list.
          </div>
        )}
      </div>
    );
  };

  return (
    <Virtuoso
      useWindowScroll
      data={employees}
      endReached={() => {
        if (hasMore && !loading && !error) {
          onLoadMore();
        }
      }}
      itemContent={(index, employee) => (
        <div className='pb-4'>
          <EmployeeCard
            key={employee.login.uuid}
            employee={employee}
            index={index % 20}
          />
        </div>
      )}
      components={{
        Footer: Footer,
      }}
      overscan={500}
    />
  );
};
