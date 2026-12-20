import { Suspense } from "react";
import { BookingWizard } from "@/components/booking/BookingWizard";

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm">Loading booking form...</div>}>
      <BookingWizard />
    </Suspense>
  );
}
