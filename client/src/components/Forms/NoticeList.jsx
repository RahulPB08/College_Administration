import React, { useState } from 'react';
import { Loader2, Upload, X, Info } from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const NoticeForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    date: '',
    details: '',
    image: null
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [preview, setPreview] = useState('');

  const validateForm = () => {
    if (!formData.title.trim()) return 'Title is required';
    if (!formData.subject.trim()) return 'Subject is required';
    if (!formData.date) return 'Date is required';
    if (!formData.details.trim()) return 'Details are required';
    if (formData.image && formData.image.size > 5 * 1024 * 1024) return 'Image size must be less than 5MB';
    return null;
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    
    if (name === 'image') {
      const file = files[0];
      if (file && file.size > 5 * 1024 * 1024) {
        toast.error('Image size must be less than 5MB');
        return;
      }
      
      setFormData(prev => ({ ...prev, [name]: file }));
      
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => setPreview(reader.result);
        reader.readAsDataURL(file);
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const clearImage = () => {
    setFormData(prev => ({ ...prev, image: null }));
    setPreview('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      toast.error(validationError);
      return;
    }

    setIsSubmitting(true);

    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => {
        if (formData[key] !== null) {
          data.append(key, formData[key]);
        }
      });

      const response = await fetch('http://localhost:4000/api/notice', {
        method: 'POST',
        body: data,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to create notice');
      }

      toast.success('Notice created successfully!');
      setFormData({
        title: '',
        subject: '',
        date: '',
        details: '',
        image: null
      });
      setPreview('');
      
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-25 mb-10 bg-gradient-to-br from-white to-blue-50 p-8 rounded-xl shadow-lg border border-blue-100">
      <div className="flex items-center justify-center mb-8">
        <Info className="text-blue-600 mr-3 h-8 w-8" />
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">Create New Notice</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 flex items-center">
            <span className="bg-blue-100 text-blue-800 mr-2 px-2 py-1 rounded-md text-xs font-bold">Required</span>
            Title
          </label>
          <input
            id="title"
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm"
            placeholder="Enter notice title"
            required
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="subject" className="block text-sm font-medium text-gray-700 flex items-center">
            <span className="bg-blue-100 text-blue-800 mr-2 px-2 py-1 rounded-md text-xs font-bold">Required</span>
            Subject
          </label>
          <input
            id="subject"
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm"
            placeholder="Enter notice subject"
            required
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="date" className="block text-sm font-medium text-gray-700 flex items-center">
            <span className="bg-blue-100 text-blue-800 mr-2 px-2 py-1 rounded-md text-xs font-bold">Required</span>
            Date
          </label>
          <input
            id="date"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm"
            required
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="details" className="block text-sm font-medium text-gray-700 flex items-center">
            <span className="bg-blue-100 text-blue-800 mr-2 px-2 py-1 rounded-md text-xs font-bold">Required</span>
            Details
          </label>
          <textarea
            id="details"
            name="details"
            value={formData.details}
            onChange={handleChange}
            rows="5"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm resize-none"
            placeholder="Enter notice details..."
            required
          />
        </div>

        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700 flex items-center">
            <span className="bg-gray-100 text-gray-800 mr-2 px-2 py-1 rounded-md text-xs font-bold">Optional</span>
            Image (max 5MB)
          </label>
          {!preview ? (
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-blue-200 border-dashed rounded-lg hover:bg-blue-50 transition-colors duration-200">
              <div className="space-y-2 text-center">
                <Upload className="mx-auto h-12 w-12 text-blue-400" />
                <div className="flex flex-col text-sm text-gray-600">
                  <label htmlFor="image" className="relative cursor-pointer bg-blue-50 rounded-md font-medium text-blue-600 hover:text-blue-500 py-2 px-4 transition-colors duration-200 mx-auto">
                    <span>Upload a file</span>
                    <input
                      id="image"
                      name="image"
                      type="file"
                      className="sr-only"
                      onChange={handleChange}
                      accept="image/png, image/jpeg, image/gif"
                    />
                  </label>
                  <p className="text-xs text-gray-500 mt-2">PNG, JPG, GIF up to 5MB</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="relative mt-2 inline-block bg-white p-2 rounded-lg shadow-md border border-gray-200">
              <img
                src={preview}
                alt="Preview"
                className="max-h-64 max-w-full rounded-md"
              />
              <button
                type="button"
                onClick={clearImage}
                className="absolute -top-3 -right-3 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 shadow-md transition-colors duration-200"
                aria-label="Remove image"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-3 px-4 rounded-lg hover:from-blue-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium text-lg shadow-md flex items-center justify-center"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin mr-2 h-5 w-5" />
                Submitting...
              </>
            ) : (
              'Submit Notice'
            )}
          </button>
        </div>
      </form>
      
      <div className="mt-6 text-center text-sm text-gray-500">
        All fields marked as required must be filled before submission
      </div>
      
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        style={{ zIndex: 9999 }}
      />
    </div>
  );
};

export default NoticeForm;