import React, { useState, useEffect, useRef } from 'react';
import { Upload, File, Trash2, AlertCircle, CheckCircle, Loader, X, Info, List, Eye, RefreshCw, FileText } from 'lucide-react';

const AdminFileManagement = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState(null); // null, 'uploading', 'success', 'error'
  const [deleteStatus, setDeleteStatus] = useState(null); // null, 'deleting', 'success', 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const [isConfirmDeleteOpen, setIsConfirmDeleteOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const toastIdCounter = useRef(0);
  
  // New state variables for PDF listing and management
  const [pdfs, setPdfs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPdfId, setSelectedPdfId] = useState(null);
  const [pdfDetails, setPdfDetails] = useState(null);
  const [isConfirmDeletePdfOpen, setIsConfirmDeletePdfOpen] = useState(false);
  const [deletingPdfId, setDeletingPdfId] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Function to fetch all PDFs
  const fetchPdfs = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:8000/pdfs');
      if (!response.ok) {
        throw new Error('Failed to fetch PDFs');
      }
      const data = await response.json();
      setPdfs(data.pdfs || []);
    } catch (error) {
      console.error('Error fetching PDFs:', error);
      showToast(error.message || 'Failed to fetch PDFs', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  // Function to fetch PDF details
  const fetchPdfDetails = async (pdfId) => {
    try {
      setIsLoading(true);
      const response = await fetch(`http://localhost:8000/pdf/${pdfId}`);
      if (!response.ok) {
        throw new Error('Failed to fetch PDF details');
      }
      const data = await response.json();
      setPdfDetails(data);
      setSelectedPdfId(pdfId);
    } catch (error) {
      console.error('Error fetching PDF details:', error);
      showToast(error.message || 'Failed to fetch PDF details', 'error');
      setPdfDetails(null);
    } finally {
      setIsLoading(false);
    }
  };

  // Function to delete specific PDF
  const deletePdf = async (pdfId) => {
    try {
      setDeleteStatus('deleting');
      const response = await fetch(`http://localhost:8000/pdf/${pdfId}`, {
        method: 'DELETE'
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to delete PDF');
      }
      
      await response.json();
      setDeleteStatus('success');
      showToast(`PDF "${pdfId}" deleted successfully`, 'success');
      setIsConfirmDeletePdfOpen(false);
      setDeletingPdfId(null);
      
      // Refresh PDF list
      setRefreshTrigger(prev => prev + 1);
      
      // Clear selection if the deleted PDF was selected
      if (selectedPdfId === pdfId) {
        setSelectedPdfId(null);
        setPdfDetails(null);
      }
    } catch (error) {
      console.error('Error deleting PDF:', error);
      setDeleteStatus('error');
      setErrorMessage(error.message || 'Failed to delete PDF');
      showToast(error.message || 'Failed to delete PDF', 'error');
    } finally {
      setDeleteStatus(null);
    }
  };

  // Load PDFs when component mounts or refreshTrigger changes
  useEffect(() => {
    fetchPdfs();
  }, [refreshTrigger]);

  // Function to show toast notifications
  const showToast = (message, type = 'info', duration = 5000) => {
    const id = toastIdCounter.current++;
    const newToast = {
      id,
      message,
      type, // 'success', 'error', 'info', 'warning'
      duration
    };
    
    setToasts(prevToasts => [...prevToasts, newToast]);
    
    // Auto dismiss after duration
    if (duration !== Infinity) {
      setTimeout(() => {
        dismissToast(id);
      }, duration);
    }
    
    return id;
  };
  
  const dismissToast = (id) => {
    setToasts(prevToasts => prevToasts.filter(toast => toast.id !== id));
  };

  // Handle file upload success/error with toast
  useEffect(() => {
    if (uploadStatus === 'success') {
      showToast('File uploaded successfully!', 'success');
      // Refresh the PDF list after successful upload
      setRefreshTrigger(prev => prev + 1);
    } else if (uploadStatus === 'error') {
      showToast(errorMessage || 'Failed to upload file', 'error');
    }
  }, [uploadStatus, errorMessage]);

  // Handle delete success/error with toast
  useEffect(() => {
    if (deleteStatus === 'success') {
      showToast('All data deleted successfully!', 'success');
      // Clear the PDF list
      setPdfs([]);
      setPdfDetails(null);
      setSelectedPdfId(null);
    } else if (deleteStatus === 'error') {
      showToast(errorMessage || 'Failed to delete data', 'error');
    }
  }, [deleteStatus, errorMessage]);

  // Reset status messages after 5 seconds
  useEffect(() => {
    if (uploadStatus === 'success' || uploadStatus === 'error') {
      const timer = setTimeout(() => {
        setUploadStatus(null);
        setErrorMessage('');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [uploadStatus]);

  useEffect(() => {
    if (deleteStatus === 'success' || deleteStatus === 'error') {
      const timer = setTimeout(() => {
        setDeleteStatus(null);
        setErrorMessage('');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [deleteStatus]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      setSelectedFile(file);
      setErrorMessage('');
      showToast(`Selected file: ${file.name}`, 'info', 3000);
    } else {
      setSelectedFile(null);
      setErrorMessage('Please select a valid PDF file');
      showToast('Please select a valid PDF file', 'warning');
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setErrorMessage('Please select a file to upload');
      showToast('Please select a file to upload', 'warning');
      return;
    }

    setUploadStatus('uploading');
    
    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const response = await fetch('http://localhost:8000/upload-pdf', {
        method: 'POST',
        body: formData,       
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to upload file');
      }

      const data = await response.json();
      setUploadStatus('success');
      setSelectedFile(null);
      // Reset file input
      document.getElementById('pdf-upload').value = '';
    } catch (error) {
      console.error('Upload error:', error);
      setUploadStatus('error');
      setErrorMessage(error.message || 'Failed to upload file');
    }
  };

  const handleDeleteAllData = async () => {
    setDeleteStatus('deleting');
    
    try {
      const response = await fetch('http://localhost:8000/delete-all-data', {
        method: 'DELETE',
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to delete data');
      }

      const data = await response.json();
      setDeleteStatus('success');
      setIsConfirmDeleteOpen(false);
      setRefreshTrigger(prev => prev + 1);
    } catch (error) {
      console.error('Delete error:', error);
      setDeleteStatus('error');
      setErrorMessage(error.message || 'Failed to delete data');
      setIsConfirmDeleteOpen(false);
    }
  };

  // Format the timestamp
  const formatTimestamp = (timestamp) => {
    if (!timestamp) return 'Unknown date';
    
    // Handling Firebase server timestamp format
    if (timestamp.seconds) {
      const date = new Date(timestamp.seconds * 1000);
      return new Intl.DateTimeFormat('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short'
      }).format(date);
    }
    
    // Fallback for string timestamps or other formats
    try {
      const date = new Date(timestamp);
      return new Intl.DateTimeFormat('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short'
      }).format(date);
    } catch {
      return 'Invalid date';
    }
  };

  // Toast component
  const Toast = ({ toast, onDismiss }) => {
    const { id, message, type } = toast;
    
    const getBgColor = () => {
      switch (type) {
        case 'success': return 'bg-green-100 border-l-4 border-green-500';
        case 'error': return 'bg-red-100 border-l-4 border-red-500';
        case 'warning': return 'bg-amber-100 border-l-4 border-amber-500';
        case 'info': 
        default: return 'bg-blue-100 border-l-4 border-blue-500';
      }
    };
    
    const getTextColor = () => {
      switch (type) {
        case 'success': return 'text-green-800';
        case 'error': return 'text-red-800';
        case 'warning': return 'text-amber-800';
        case 'info':
        default: return 'text-blue-800';
      }
    };
    
    const getIcon = () => {
      switch (type) {
        case 'success': return <CheckCircle className="text-green-500" size={20} />;
        case 'error': return <AlertCircle className="text-red-500" size={20} />;
        case 'warning': return <AlertCircle className="text-amber-500" size={20} />;
        case 'info':
        default: return <Info className="text-blue-500" size={20} />;
      }
    };
    
    return (
      <div className={`flex items-center justify-between p-4 mb-3 shadow-md rounded-md animate-slide-in ${getBgColor()}`}>
        <div className="flex items-center">
          <div className="flex-shrink-0 mr-3">
            {getIcon()}
          </div>
          <div className={`text-sm font-medium ${getTextColor()}`}>
            {message}
          </div>
        </div>
        <button 
          onClick={() => onDismiss(id)}
          className="ml-4 text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
          aria-label="Close"
        >
          <X size={16} />
        </button>
      </div>
    );
  };

  // Toast container
  const ToastContainer = () => {
    return (
      <div className="fixed top-4 right-4 w-72 z-50">
        {toasts.map(toast => (
          <Toast key={toast.id} toast={toast} onDismiss={dismissToast} />
        ))}
      </div>
    );
  };

  // Status indicator component
  const StatusIndicator = ({ status, type }) => {
    if (!status) return null;

    const getContent = () => {
      switch (status) {
        case 'uploading':
        case 'deleting':
          return (
            <div className="flex items-center text-blue-600">
              <Loader size={18} className="animate-spin mr-2" />
              <span>{type === 'upload' ? 'Uploading...' : 'Deleting...'}</span>
            </div>
          );
        case 'success':
          return (
            <div className="flex items-center text-green-600">
              <CheckCircle size={18} className="mr-2" />
              <span>{type === 'upload' ? 'Upload successful!' : 'All data deleted successfully!'}</span>
            </div>
          );
        case 'error':
          return (
            <div className="flex items-center text-red-600">
              <AlertCircle size={18} className="mr-2" />
              <span>{errorMessage || `${type === 'upload' ? 'Upload' : 'Delete'} failed!`}</span>
            </div>
          );
        default:
          return null;
      }
    };

    return (
      <div className="mt-2">
        {getContent()}
      </div>
    );
  };

  // Confirmation Dialog for Delete All
  const ConfirmDeleteDialog = () => {
    if (!isConfirmDeleteOpen) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 max-w-md w-full shadow-xl">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Confirm Delete All Data</h3>
          <p className="text-gray-600 mb-6">
            Are you sure you want to delete all uploaded documents and their data? This action cannot be undone.
          </p>
          <div className="flex justify-end space-x-3">
            <button
              onClick={() => setIsConfirmDeleteOpen(false)}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleDeleteAllData}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
              disabled={deleteStatus === 'deleting'}
            >
              {deleteStatus === 'deleting' ? 'Deleting...' : 'Delete All'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Confirmation Dialog for Delete Specific PDF
  const ConfirmDeletePdfDialog = () => {
    if (!isConfirmDeletePdfOpen) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 max-w-md w-full shadow-xl">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Confirm Delete PDF</h3>
          <p className="text-gray-600 mb-6">
            Are you sure you want to delete "{deletingPdfId}"? This action cannot be undone.
          </p>
          <div className="flex justify-end space-x-3">
            <button
              onClick={() => {
                setIsConfirmDeletePdfOpen(false);
                setDeletingPdfId(null);
              }}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => deletePdf(deletingPdfId)}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
              disabled={deleteStatus === 'deleting'}
            >
              {deleteStatus === 'deleting' ? 'Deleting...' : 'Delete PDF'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 pt-20">
      {/* Toast Container */}
      <ToastContainer />
      
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Chatbot File Management</h2>

      {/* Upload Section */}
      <div className="mb-8">
        <h3 className="text-lg font-medium text-gray-700 mb-3">Upload PDF Document</h3>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 bg-gray-50">
          <div className="flex flex-col items-center justify-center">
            <Upload size={36} className="text-gray-400 mb-2" />
            <p className="text-sm text-gray-500 mb-4">PDF files only</p>
            
            <input
              id="pdf-upload"
              type="file"
              accept="application/pdf"
              onChange={handleFileChange}
              className="hidden"
            />
            
            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs">
              <label 
                htmlFor="pdf-upload"
                className="flex-1 px-4 py-2 bg-blue-50 text-blue-600 rounded cursor-pointer border border-blue-200 hover:bg-blue-100 transition-colors text-center"
              >
                Select File
              </label>
              
              <button
                onClick={handleUpload}
                disabled={!selectedFile || uploadStatus === 'uploading'}
                className={`flex-1 px-4 py-2 rounded flex items-center justify-center gap-2 ${
                  !selectedFile || uploadStatus === 'uploading'
                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                } transition-colors`}
              >
                {uploadStatus === 'uploading' ? (
                  <>
                    <Loader size={16} className="animate-spin" />
                    <span>Uploading...</span>
                  </>
                ) : (
                  <>
                    <Upload size={16} />
                    <span>Upload</span>
                  </>
                )}
              </button>
            </div>
            
            {selectedFile && (
              <div className="mt-4 flex items-center text-sm text-gray-600">
                <File size={16} className="mr-2" />
                <span className="truncate max-w-xs">{selectedFile.name}</span>
              </div>
            )}
          </div>
        </div>
        
        <StatusIndicator status={uploadStatus} type="upload" />
      </div>

      {/* PDF List Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-medium text-gray-700">PDF Documents</h3>
          <button 
            onClick={() => setRefreshTrigger(prev => prev + 1)} 
            className="flex items-center text-blue-600 text-sm hover:text-blue-800"
            disabled={isLoading}
          >
            <RefreshCw size={16} className={`mr-1 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
        
        <div className="border border-gray-200 rounded-lg bg-white overflow-hidden">
          {isLoading && pdfs.length === 0 ? (
            <div className="flex justify-center items-center p-8">
              <Loader size={24} className="animate-spin text-blue-600" />
              <span className="ml-2 text-gray-600">Loading documents...</span>
            </div>
          ) : pdfs.length === 0 ? (
            <div className="p-6 text-center text-gray-500">
              <FileText size={36} className="mx-auto mb-2 text-gray-400" />
              <p>No PDF documents found</p>
              <p className="text-sm mt-1">Upload a PDF to get started</p>
            </div>
          ) : (
            <div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Filename
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Uploaded
                      </th>
                      <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {pdfs.map((pdf) => (
                      <tr 
                        key={pdf.id} 
                        className={`hover:bg-gray-50 ${selectedPdfId === pdf.id ? 'bg-blue-50' : ''}`}
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <File size={16} className="text-gray-500 mr-2" />
                            <span className="font-medium text-gray-900 truncate max-w-xs">{pdf.filename}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {formatTimestamp(pdf.timestamp)}
                        </td>
                       
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* PDF Details Section */}
      {selectedPdfId && pdfDetails && (
        <div className="mb-8">
          <h3 className="text-lg font-medium text-gray-700 mb-3">PDF Details</h3>
          <div className="border border-gray-200 rounded-lg bg-white p-4">
            <div className="flex justify-between mb-4 items-start">
              <div>
                <h4 className="font-medium text-gray-900">{pdfDetails.filename}</h4>
                <p className="text-sm text-gray-500 mt-1">
                  Uploaded: {formatTimestamp(pdfDetails.timestamp)}
                </p>
              </div>
              <button
                onClick={() => {
                  setDeletingPdfId(selectedPdfId);
                  setIsConfirmDeletePdfOpen(true);
                }}
                className="text-red-600 hover:text-red-800 p-1"
              >
                <Trash2 size={16} />
              </button>
            </div>
            <div className="py-2 border-t border-gray-200">
              <dl className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Document ID</dt>
                  <dd className="mt-1 text-sm text-gray-900 break-all">{pdfDetails.id}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Number of Text Chunks</dt>
                  <dd className="mt-1 text-sm text-gray-900">{pdfDetails.chunk_count || 'N/A'}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      )}

 
      <div>
        <h3 className="text-lg font-medium text-gray-700 mb-3">Data Management</h3>
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-start">
            <Trash2 size={24} className="text-red-600 mr-3 mt-0.5" />
            <div>
              <h4 className="font-medium text-red-600">Delete All Document Data</h4>
              <p className="text-sm text-gray-600 mt-1 mb-3">
                This will permanently delete all uploaded documents and their processed data. 
                This action cannot be undone.
              </p>
              <button
                onClick={() => setIsConfirmDeleteOpen(true)}
                disabled={deleteStatus === 'deleting'}
                className={`px-4 py-2 rounded text-sm flex items-center ${
                  deleteStatus === 'deleting'
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-red-600 text-white hover:bg-red-700'
                } transition-colors`}
              >
                {deleteStatus === 'deleting' ? (
                  <>
                    <Loader size={14} className="animate-spin mr-2" />
                    <span>Deleting...</span>
                  </>
                ) : (
                  <>
                    <Trash2 size={14} className="mr-2" />
                    <span>Delete All Data</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <StatusIndicator status={deleteStatus} type="delete" />
      </div>

      {/* Confirmation Dialogs */}
      <ConfirmDeleteDialog />
      <ConfirmDeletePdfDialog />

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        .animate-slide-in {
          animation: slideIn 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default AdminFileManagement;