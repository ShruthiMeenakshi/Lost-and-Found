import React from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { lostFoundApi } from '../services/api';
import ItemForm from '../components/ItemForm';

const AddItem = () => {
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    try {
      await lostFoundApi.createItem(formData);
      toast.success('Item added successfully');
      navigate('/');
    } catch (error) {
      toast.error('Failed to add item');
    }
  };

  const handleCancel = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Report Lost Item</h1>
          <p className="mt-1 text-sm text-gray-500">
            Fill in the details below to report a lost item
          </p>
        </div>

        <ItemForm
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isEditing={false}
        />
      </div>
    </div>
  );
};

export default AddItem;