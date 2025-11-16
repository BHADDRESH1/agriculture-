import React, { useEffect, useState } from 'react';
import { fetchMachinery } from '../../services/geminiService';
import { Machinery } from '../../types';
import { Icons } from '../icons';

const LoadingSpinner = () => (
  <div className="flex justify-center items-center h-96">
    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
  </div>
);

const MachineryCard: React.FC<{ item: Machinery }> = ({ item }) => (
    <div className="bg-surface rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 flex flex-col">
        <img className="w-full h-48 object-cover" src={`${item.imageUrl}?${item.id}`} alt={item.type} />
        <div className="p-4 flex flex-col flex-grow">
            <h3 className="text-lg font-bold text-text-primary">{item.model}</h3>
            <p className="text-sm text-text-secondary mt-1">{item.type} from {item.ownerName}</p>
            <p className="text-sm text-text-secondary mt-1">Location: {item.location}</p>
            <div className="mt-4">
                <p className="text-xl font-bold text-primary">${item.ratePerHour.toFixed(2)}<span className="text-sm font-normal text-text-secondary">/hour</span></p>
            </div>
            <button className="w-full mt-auto pt-2 bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-dark transition-colors duration-300 mt-4">
                Rent Now
            </button>
        </div>
    </div>
);

const MachineryRental: React.FC = () => {
  const [machinery, setMachinery] = useState<Machinery[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMachinery = async () => {
      setLoading(true);
      const data = await fetchMachinery();
      setMachinery(data);
      setLoading(false);
    };
    loadMachinery();
  }, []);

  return (
    <div className="p-8">
      <div className="flex items-center mb-6">
        <Icons.Machinery className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold text-text-primary ml-3">Machinery Rental</h1>
      </div>
      {loading ? (
        <LoadingSpinner />
      ) : machinery.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {machinery.map(item => <MachineryCard key={item.id} item={item} />)}
        </div>
      ) : (
        <p className="text-text-secondary text-center py-10">Could not fetch machinery. Please try again later.</p>
      )}
    </div>
  );
};

export default MachineryRental;
