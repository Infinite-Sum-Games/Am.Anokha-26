import Image from 'next/image';
import { formatCurrency, toTitleCase } from '@/lib/utilityFunctions';
import type { Event } from '@/types/eventTypes';

type Props = {
  event: Event;
};

export function EventCard({ event }: Props) {
  return (
    <div className="rounded-xl p-4 shadow-lg bg-anokha-dark-600 border border-anokha-blue-400 space-y-2 glass">
      <div className="w-full h-48 relative">
        {event.eventImageURL ? (
          <Image
            src={event.eventImageURL}
            alt={event.eventName}
            fill
            className="object-cover rounded-lg"
            sizes="(max-width: 768px) 100vw, 400px"
            priority
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-anokha-blue-500/20 text-anokha-blue-400 rounded-lg">
            <span className="text-lg font-bold">No Image</span>
          </div>
        )}
      </div>
      <div className="text-xl font-semibold text-anokha-gold-500">
        {toTitleCase(event.eventName)}
      </div>
      <div className="text-sm text-anokha-blue-400">
        {event.eventDate} · {event.eventTime}
      </div>
      <div className="text-sm text-white/90">{event.eventDescription}</div>
      <div className="text-sm text-anokha-gold-500 font-medium">
        {formatCurrency(event.eventPrice)}
      </div>
    </div>
  );
}
