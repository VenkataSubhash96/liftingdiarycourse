"use client";

import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";

export function DatePicker({ selected }: { selected: Date }) {
  const router = useRouter();

  return (
    <Card>
      <CardContent className="p-3">
        <Calendar
          mode="single"
          selected={selected}
          onSelect={(date) => {
            if (date) {
              router.push(`/dashboard?date=${format(date, "yyyy-MM-dd")}`);
            }
          }}
        />
      </CardContent>
    </Card>
  );
}
