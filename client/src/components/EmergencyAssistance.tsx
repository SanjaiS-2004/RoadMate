import { FC } from 'react';
import { useToast } from '@/hooks/use-toast';

const EmergencyAssistance: FC = () => {
  const { toast } = useToast();

  const handleEmergencyCall = () => {
    // In a real app, this would initiate a phone call to emergency services
    // For now, we'll just show a toast notification
    toast({
      title: "Emergency Call",
      description: "Initiating emergency call. In a real app, this would connect you to emergency services.",
      variant: "destructive"
    });
  };

  return (
    <section className="mb-10 animate-slide-up">
      <div className="bg-accent/10 border border-accent/20 rounded-xl p-4 shadow-sm">
        <div className="flex items-center">
          <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mr-3">
            <i className="fa-solid fa-exclamation-triangle text-accent text-xl"></i>
          </div>
          <div className="flex-1">
            <h3 className="font-medium text-accent">Emergency Assistance</h3>
            <p className="text-sm text-gray-500">Need immediate help? Contact emergency services</p>
          </div>
          <button 
            className="bg-accent text-white px-4 py-2 rounded-lg font-medium"
            onClick={handleEmergencyCall}
          >
            Call Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default EmergencyAssistance;
