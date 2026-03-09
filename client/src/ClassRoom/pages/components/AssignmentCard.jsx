import React from 'react';
import { FileText, Clock, ChevronDown, Download, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const AssignmentCard = ({
  submission,
  expandedSubmission,
  toggleSubmissionDetails,
  formatDate,
  getStatusBadge
}) => {
  // Add null checks for submission and submission.assignment
  const assignmentTitle = submission?.assignment?.title || 'Untitled Assignment';
  const submissionDate = submission?.submittedAt ? formatDate(submission.submittedAt) : 'Unknown date';
  const status = submission?.status || 'unknown';
  
  // Safely access other properties with fallbacks
  const fileName = submission?.fileName || 'No file';
  const feedback = submission?.feedback || 'No feedback provided';
  const grade = submission?.grade !== undefined ? submission.grade : 'Not graded yet';
  const teacherFeedback = submission?.teacherFeedback || 'No teacher feedback yet';
  
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div 
        className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between cursor-pointer"
        onClick={() => toggleSubmissionDetails(submission?._id)}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center mb-1">
            <FileText className="w-4 h-4 text-blue-500 mr-2 flex-shrink-0" />
            <h3 className="font-medium text-gray-900 truncate">{assignmentTitle}</h3>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center text-sm text-gray-500 mt-1">
            <div className="flex items-center">
              <Clock className="w-3 h-3 mr-1" /> 
              <span>Submitted: {submissionDate}</span>
            </div>
            <span className="hidden sm:inline mx-2">•</span>
            <div className="mt-1 sm:mt-0">
              {getStatusBadge(status)}
            </div>
          </div>
        </div>
        <div className="flex items-center mt-3 sm:mt-0">
          <ChevronDown 
            className={`w-5 h-5 text-gray-400 transition-transform ${
              expandedSubmission === submission?._id ? 'transform rotate-180' : ''
            }`} 
          />
        </div>
      </div>
      
      {expandedSubmission === submission?._id && (
        <div className="px-4 pb-4 pt-2 border-t border-gray-100 bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Submission Details</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <span className="text-gray-600 w-24 flex-shrink-0">File:</span>
                  <span className="text-gray-900 font-medium flex items-center">
                    <FileText className="w-3 h-3 mr-1 text-blue-500" />
                    {fileName}
                    {submission?.fileUrl && (
                      <a 
                        href={submission.fileUrl} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="ml-2 text-blue-500 hover:text-blue-600 inline-flex items-center"
                      >
                        <Download className="w-3 h-3 mr-1" /> Download
                      </a>
                    )}
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-gray-600 w-24 flex-shrink-0">Feedback:</span>
                  <span className="text-gray-900">{feedback}</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Grading Information</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <span className="text-gray-600 w-24 flex-shrink-0">Grade:</span>
                  <span className="text-gray-900 font-medium">{grade}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-gray-600 w-24 flex-shrink-0">Teacher:</span>
                  <span className="text-gray-900">{teacherFeedback}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssignmentCard;