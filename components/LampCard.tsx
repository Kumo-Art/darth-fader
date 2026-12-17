import { Card } from "@/components/ui/card";
import { Lamp } from "@/types/lamp";

interface LampCardProps {
  lamp: Lamp;
}

const LampCard = ({ lamp }: LampCardProps) => {
  return (
    <Card className="border-zinc-200 bg-white text-zinc-900">
      <span className="font-medium">{lamp.name}</span>
      <span className="text-sm opacity-70">{lamp.price}</span>
    </Card>
  );
};

export default LampCard;
