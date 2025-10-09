import { Check } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface PricingCardProps {
  title: string;
  price: string;
  period?: string;
  features: string[];
  highlighted?: boolean;
}

const PricingCard = ({ title, price, period = "year", features, highlighted = false }: PricingCardProps) => {
  return (
    <Card className={`relative overflow-hidden transition-all duration-300 bg-white ${
      highlighted 
        ? "border-blue-200 shadow-xl scale-105 hover:ring-1 hover:ring-blue-300" 
        : "border-gray-200 hover:border-blue-200 shadow-lg hover:shadow-xl hover:ring-1 hover:ring-blue-200"
    }`}>
      {highlighted && (
        <div className="absolute top-0 right-0 bg-blue-500 text-white text-xs font-semibold px-4 py-1 rounded-bl-lg shadow-sm">
          Popular
        </div>
      )}
      <CardHeader className="text-center pb-8 pt-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
        <div className="mt-4">
          <span className="text-5xl font-bold text-blue-600">{price}</span>
          {price !== "Custom" && <span className="text-gray-500 text-lg">{period}</span>}
        </div>
      </CardHeader>
      <CardContent className="pb-8">
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <span className="text-sm text-gray-700">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="pt-0 pb-8">
        <a href="#contact">
          <Button 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            Get Started
          </Button>
        </a>
      </CardFooter>
    </Card>
  );
};

export default PricingCard;
