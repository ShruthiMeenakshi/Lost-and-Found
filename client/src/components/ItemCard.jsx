import React from 'react';
import { Edit2, Trash2, MapPin, Calendar, User, Package } from 'lucide-react';

const ItemCard = ({ item, onEdit, onDelete }) => {
  const getStatusColor = (status) => {
    switch(status) {
      case 'resolved': return 'bg-green-100 text-green-800 border-green-200';
      case 'claimed': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-100">
      <div className="p-5">
        {/* Header with Status */}
        <div className="flex justify-between items-start mb-3">
          <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusColor(item.status)}`}>
            {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
          </span>
          <div className="flex space-x-2">
            <button
              onClick={() => onEdit(item)}
              className="p-1 text-indigo-600 hover:bg-indigo-50 rounded transition duration-150"
              title="Edit"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(item.id)}
              className="p-1 text-red-600 hover:bg-red-50 rounded transition duration-150"
              title="Delete"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Item Details */}
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.lostItem}</h3>
        
        <div className="space-y-2 mb-3">
          <div className="flex items-center text-sm text-gray-600">
            <User className="w-4 h-4 mr-2 text-gray-400" />
            <span>{item.personName}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="w-4 h-4 mr-2 text-gray-400" />
            <span>{item.location}</span>
          </div>
          
          <div className="flex items-center text-sm text-gray-600">
            <Calendar className="w-4 h-4 mr-2 text-gray-400" />
            <span>{formatDate(item.date)}</span>
          </div>
        </div>

        {/* Description */}
        {item.description && (
          <p className="text-sm text-gray-500 border-t pt-3 mt-2">
            {item.description.length > 100 
              ? `${item.description.substring(0, 100)}...` 
              : item.description}
          </p>
        )}
      </div>
    </div>
  );
};

export default ItemCard;