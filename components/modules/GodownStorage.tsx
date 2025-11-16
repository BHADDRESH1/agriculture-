import React, { useEffect, useState } from 'react';
import { fetchGodownStock } from '../../services/geminiService';
import { GodownStock } from '../../types';
import { Icons } from '../icons';

const LoadingSpinner = () => (
  <div className="flex justify-center items-center h-96">
    <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
  </div>
);

const GodownStorage: React.FC = () => {
  const [stock, setStock] = useState<GodownStock[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStock = async () => {
      setLoading(true);
      const data = await fetchGodownStock();
      setStock(data);
      setLoading(false);
    };
    loadStock();
  }, []);

  return (
    <div className="p-8">
      <div className="flex items-center mb-6">
        <Icons.Warehouse className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold text-text-primary ml-3">Godown Storage</h1>
      </div>
      {loading ? (
        <LoadingSpinner />
      ) : stock.length > 0 ? (
        <div className="bg-surface rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Product Name</th>
                            <th scope="col" className="px-6 py-3">Farmer</th>
                            <th scope="col" className="px-6 py-3">Quantity (kg)</th>
                            <th scope="col" className="px-6 py-3">Storage Date</th>
                            <th scope="col" className="px-6 py-3">Rack Location</th>
                        </tr>
                    </thead>
                    <tbody>
                        {stock.map((item) => (
                            <tr key={item.id} className="bg-white border-b hover:bg-gray-50">
                                <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                                    {item.productName}
                                </th>
                                <td className="px-6 py-4">{item.farmerName}</td>
                                <td className="px-6 py-4">{item.quantityKg.toLocaleString()}</td>
                                <td className="px-6 py-4">{item.storageDate}</td>
                                <td className="px-6 py-4">{item.rackLocation}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
      ) : (
        <p className="text-text-secondary text-center py-10">Could not fetch godown stock. Please try again later.</p>
      )}
    </div>
  );
};

export default GodownStorage;
