export interface TestimonialCardProps {
  quote: string;
  author: string;
  vehicle?: string;
  rating?: number;
}

export function TestimonialCard({
  quote,
  author,
  vehicle,
  rating = 5,
}: TestimonialCardProps) {
  return (
    <article className="card-matte hover-blue-glow flex flex-col justify-between p-6 transition-metallic">
      <div>
        <div className="mb-4 flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <svg
              key={i}
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill={i < rating ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="1.5"
              className={i < rating ? "text-electric-blue" : "text-metallic-dark"}
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          ))}
        </div>
        <blockquote className="text-metallic leading-relaxed">
          &ldquo;{quote}&rdquo;
        </blockquote>
      </div>
      <footer className="mt-6 border-t border-metallic/15 pt-4">
        <cite className="not-italic">
          <span className="block font-medium text-warm-white">{author}</span>
          {vehicle && (
            <span className="text-sm text-metallic-dark">{vehicle}</span>
          )}
        </cite>
      </footer>
    </article>
  );
}
