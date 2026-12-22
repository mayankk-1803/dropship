"use client";

export function VelocityMarquee({ countdown }: { countdown: string }) {
  const messages = [
    `Drop 04 ends in ${countdown}`,
    "Pan-India express delivery",
    "Free shipping over ₹1,999",
    "7-day easy replacement",
    "UPI · Card · Cash on delivery",
    "Use DROP20 for 20% off",
  ];

  return (
    <div className="marquee-container relative flex h-full min-w-0 flex-1 items-center overflow-hidden">
      <div className="animate-marquee-left whitespace-nowrap text-[11px] font-semibold sm:text-xs">
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {[...messages, ...messages].map((message, index) => (
              <span key={index} aria-hidden={index >= messages.length} className="inline-flex items-center gap-6 px-6 tabular-nums">
                {message}
                <span aria-hidden="true" className="text-white/50">·</span>
              </span>
            ))}
          </div>
        ))}
      </div>
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-accent to-transparent" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-5 bg-gradient-to-l from-accent to-transparent" />
    </div>
  );
}
