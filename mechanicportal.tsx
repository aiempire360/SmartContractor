// src/pages/mechanic/JobRequestsPage.tsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Clock, MapPin, Image as ImageIcon, Check, X } from 'lucide-react';
import { format } from 'date-fns';
import { ServiceRequest } from '../../types';

const JobRequestsPage: React.FC = () => {
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [acceptingId, setAcceptingId] = useState<string | null>(null);

  useEffect(() => {
    fetchJobRequests();
  }, []);

  const fetchJobRequests = async () => {
    try {
      // Replace with your API endpoint
      const response = await axios.get('/api/job-requests');
      setRequests(response.data);
    } catch (error) {
      console.error('Error fetching job requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (requestId: string) => {
    setAcceptingId(requestId);
    try {
      // Replace with your n8n webhook URL
      await axios.post('https://your-n8n-webhook-url/accept-job', {
        requestId,
        mechanicId: 'current-mechanic-id', // Replace with actual mechanic ID
      });
      
      // Remove from list after acceptance
      setRequests(requests.filter(req => req.id !== requestId));
    } catch (error) {
      console.error('Error accepting job:', error);
    } finally {
      setAcceptingId(null);
    }
  };

  const handleDecline = async (requestId: string) => {
    try {
      // Replace with your n8n webhook URL
      await axios.post('https://your-n8n-webhook-url/decline-job', {
        requestId,
        mechanicId: 'current-mechanic-id',
      });
      
      // Remove from list after decline
      setRequests(requests.filter(req => req.id !== requestId));
    } catch (error) {
      console.error('Error declining job:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Available Job Requests
          </h1>
          <p className="text-gray-600 mt-2">
            Accept or decline new service requests
          </p>
        </div>
        <div className="text-sm font-medium text-gray-500">
          {requests.length} requests available
        </div>
      </div>

      {requests.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-8 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-700 mb-2">
            No Available Jobs
          </h3>
          <p className="text-gray-500">
            There are no new job requests at the moment. Check back later!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {requests.map((request) => (
            <div
              key={request.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              {/* Request Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="inline-block px-3 py-1 text-xs font-medium bg-primary-100 text-primary-800 rounded-full">
                      {request.category}
                    </span>
                    <h3 className="text-lg font-semibold text-gray-800 mt-2">
                      {request.userName}
                    </h3>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-500">Request ID</div>
                    <div className="font-mono text-sm text-gray-700">
                      {request.id.slice(0, 8)}
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-600 line-clamp-2">
                  {request.description}
                </p>
              </div>

              {/* Request Details */}
              <div className="p-6 space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-gray-700">Address</div>
                    <div className="text-sm text-gray-600">{request.address}</div>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium text-gray-700">Preferred Time</div>
                    <div className="text-sm text-gray-600">
                      {format(new Date(request.preferredTimeSlot), 'MMM d, yyyy h:mm a')}
                    </div>
                  </div>
                </div>

                {request.images.length > 0 && (
                  <div className="flex items-start space-x-3">
                    <ImageIcon className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <div className="text-sm font-medium text-gray-700">Images</div>
                      <div className="text-sm text-gray-600">
                        {request.images.length} photo(s) attached
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="p-6 border-t border-gray-100 bg-gray-50">
                <div className="flex space-x-3">
                  <button
                    onClick={() => handleAccept(request.id)}
                    disabled={acceptingId === request.id}
                    className="flex-1 bg-primary-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    {acceptingId === request.id ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Accepting...</span>
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Accept Job</span>
                      </>
                    )}
                  </button>
                  
                  <button
                    onClick={() => handleDecline(request.id)}
                    className="flex-1 bg-white text-gray-700 py-2 px-4 rounded-lg font-medium border border-gray-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 flex items-center justify-center space-x-2"
                  >
                    <X className="w-4 h-4" />
                    <span>Decline</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default JobRequestsPage;