import { Sofa, Package, Hammer, Users, Truck } from 'lucide-react';

const iconMap = {
  'moving-furniture': Sofa,
  'moving-boxes': Package,
  'carpenter-service': Hammer,
  'labour-service': Users,
  'rent-truck-pickup': Truck,
};

export default function ServiceIcon({ id, className = 'w-6 h-6' }) {
  const Icon = iconMap[id] || Truck;
  return <Icon className={className} />;
}
