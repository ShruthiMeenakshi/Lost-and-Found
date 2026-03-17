import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { lostFoundApi } from '../services/api';
import ItemList from '../components/ItemList';
import { Package, Clock, CheckCircle, Users } from 'lucide-react';

const Home = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const data = await lostFoundApi.getAllItems();
      setItems(data);
    } catch (error) {
      toast.error('Failed to fetch items');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    navigate(`/edit/${item.id}`);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    
    try {
      await lostFoundApi.deleteItem(id);
      setItems(items.filter(item => item.id !== id));
      toast.success('Item deleted successfully');
    } catch (error) {
      toast.error('Failed to delete item');
    }
  };

  // Calculate statistics
  const stats = [
    {
      name: 'Total Items',
      value: items.length,
      icon: Package,
      color: 'bg-indigo-500'
    },
    {
      name: 'Pending',
      value: items.filter(i => i.status === 'pending').length,
      icon: Clock,
      color: 'bg-yellow-500'
    },
    {
      name: 'Resolved',
      value: items.filter(i => i.status === 'resolved').length,
      icon: CheckCircle,
      color: 'bg-green-500'
    },
    {
      name: 'Claimed',
      value: items.filter(i => i.status === 'claimed').length,
      icon: Users,
      color: 'bg-blue-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">
            Overview of all lost and found items
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{stat.name}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Items List */}
        <ItemList
          items={items}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onRefresh={fetchItems}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default Home;