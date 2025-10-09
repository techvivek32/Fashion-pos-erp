import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FeatureCard = ({ icon: Icon, title, description }: FeatureCardProps) => {
  return (
    <Card className="group border-gray-200 hover:border-blue-300 transition-all duration-300 shadow-sm hover:shadow-lg hover:ring-1 hover:ring-blue-200 bg-white">
      <CardContent className="p-6 text-center h-full flex flex-col">
        <div className="mx-auto w-16 h-16 mb-6 rounded-2xl bg-blue-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm">
          <Icon className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">{title}</h3>
        <p className="text-sm text-gray-600 leading-relaxed flex-grow">{description}</p>

      </CardContent>
    </Card>
  );
};

export default FeatureCard;
