'use client';

import { CalendarIcon } from 'lucide-react';
import { Button } from '../ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Calendar } from '../ui/calendar';
import { format } from 'date-fns';
import { useState } from 'react';

export default function DatePickerInput() {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState<Date>();

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            className="justify-between px-2.5 font-normal"
          >
            {date ? (
              <span>{format(new Date(date), 'dd MMMM yyyy')}</span>
            ) : (
              <span className="text-muted-foreground">Select date</span>
            )}
            <CalendarIcon />
          </Button>
        }
      />
      <PopoverContent align="start" className="w-auto overflow-hidden p-1">
        <Calendar
          mode="single"
          captionLayout="dropdown"
          selected={date}
          onSelect={(d) => {
            setDate(d);
            setOpen(false);
          }}
          defaultMonth={date}
        />
      </PopoverContent>
    </Popover>
  );
}
