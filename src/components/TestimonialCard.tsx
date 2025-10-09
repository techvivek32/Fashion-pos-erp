import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";
// Using a standard <img> to keep visuals identical and avoid loader differences

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  image: string;
}

const TestimonialCard = ({ quote, author, role, image }: TestimonialCardProps) => {
  return (
    <Card className="border-border transition-all duration-300">
      <CardContent className="p-8">
        <Quote className="w-10 h-10 text-accent mb-4" />
        <p className="text-foreground leading-relaxed mb-6 italic">"{quote}"</p>
        <div className="flex items-center gap-4">
          <img
            src={image}
            alt={author}
            className="w-14 h-14 rounded-full object-cover border-2 border-secondary"
          />
          <div>
            <p className="font-semibold text-foreground">{author}</p>
            <p className="text-sm text-muted-foreground">{role}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TestimonialCard;
