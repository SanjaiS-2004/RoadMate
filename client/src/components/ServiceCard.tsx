import { FC } from 'react';
import { useLocation } from 'wouter';
import { type ServiceProvider } from '@shared/schema';

interface ServiceCardProps {
  service: ServiceProvider;
  categories?: string[];
}

const ServiceCard: FC<ServiceCardProps> = ({ service, categories = [] }) => {
  const [, navigate] = useLocation();

  const handleClick = () => {
    navigate(`/service/${service.id}`);
  };

  return (
    <div 
      className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
      onClick={handleClick}
    >
      <div className="flex">
        <div className="w-16 h-16 bg-background rounded-lg overflow-hidden flex-shrink-0 mr-3">
          {service.imageUrl ? (
            <img src={service.imageUrl} alt={service.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-primary/10">
              <i className="fa-solid fa-car-side text-primary text-xl"></i>
            </div>
          )}
        </div>
        <div className="flex-1">
          <div className="flex justify-between">
            <h3 className="font-medium">{service.name}</h3>
            <span className="text-sm flex items-center text-gray-500">
              <i className="fa-solid fa-star text-secondary mr-1"></i> {service.rating.toFixed(1)}
            </span>
          </div>
          <p className="text-sm text-gray-500 mb-2">
            {categories.length > 0 
              ? categories.join(' • ') 
              : 'Roadside Assistance'}
          </p>
          <div className="flex justify-between items-center">
            <span className="text-xs flex items-center">
              <i className="fa-solid fa-map-marker-alt text-primary mr-1"></i> {service.distance.toFixed(1)} miles
            </span>
            <span className="text-xs flex items-center text-primary font-medium">
              <i className="fa-solid fa-clock mr-1"></i> {service.eta} min ETA
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
