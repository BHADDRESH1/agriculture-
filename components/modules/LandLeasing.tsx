import React, { useEffect, useState } from 'react';
import { fetchLandListings } from '../../services/geminiService';
import { LandListing } from '../../types';
import { Icons } from '../icons';

const LoadingSpinner = () => (
  <div className="flex justify-center items-center h-96">
    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
  </div>
);

const LandCard: React.FC<{ listing: LandListing }> = ({ listing }) => (
    <div className="bg-surface rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 flex flex-col">
        <img className="w-full h-48 object-cover" src={`${listing.imageUrl}?${listing.id}`} alt={listing.location} />
        <div className="p-4 flex flex-col flex-grow">
            <h3 className="text-lg font-bold text-text-primary">{listing.areaAcres} Acres in {listing.location}</h3>
            <p className="text-sm text-text-secondary mt-1">Owner: {listing.ownerName}</p>
            <p className="text-sm text-text-secondary mt-1">Soil Type: {listing.soilType}</p>
            <div className="mt-4">
                <p className="text-xl font-bold text-primary">${listing.pricePerYear.toLocaleString()}<span className="text-sm font-normal text-text-secondary">/year</span></p>
            </div>
            <button className="w-full mt-auto pt-2 bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-dark transition-colors duration-300 mt-4">
                Lease Now
            </button>
        </div>
    </div>
);

const LandLeasing: React.FC = () => {
  const [listings, setListings] = useState<LandListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadListings = async () => {
      setLoading(true);
      const data = await fetchLandListings();
      setListings(data);
      setLoading(false);
    };
    loadListings();
  }, []);

  return (
    <div className="p-8">
      <div className="flex items-center mb-6">
        <Icons.Land className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold text-text-primary ml-3">Land Leasing</h1>
      </div>
      {loading ? (
        <LoadingSpinner />
      ) : listings.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {listings.map(listing => <LandCard key={listing.id} listing={listing} />)}
        </div>
      ) : (
         <p className="text-text-secondary text-center py-10">Could not fetch land listings. Please try again later.</p>
      )}
    </div>
  );
};

export default LandLeasing;
