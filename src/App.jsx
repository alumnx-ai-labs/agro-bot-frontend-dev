import React, { useState } from 'react';
import ChatInterface from './components/ChatInterface';
import UploadInterface from './components/UploadInterface';

const experts = [
  "Dr. Sarah Johnson - Crop Disease Specialist",
  "Prof. Mike Chen - Soil Science Expert", 
  "Dr. Emily Rodriguez - Sustainable Farming Advisor",
  "Dr. James Wilson - Livestock Nutrition Specialist",
  "Dr. Lisa Thompson - Irrigation Management Expert"
];

function App() {
  const [activeTab, setActiveTab] = useState('chat');
  const [selectedExpert, setSelectedExpert] = useState(experts[0]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">
              Expert Agricultural Chatbot
            </h1>
            <p className="text-white/80 text-lg">
              Get expert advice from agricultural specialists
            </p>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-t-lg shadow-lg">
            <div className="flex border-b">
              <button
                onClick={() => setActiveTab('chat')}
                className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${
                  activeTab === 'chat'
                    ? 'bg-green-500 text-white'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                }`}
              >
                Chat with Expert
              </button>
              <button
                onClick={() => setActiveTab('upload')}
                className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${
                  activeTab === 'upload'
                    ? 'bg-green-500 text-white'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                }`}
              >
                Upload Documents
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="bg-white rounded-b-lg shadow-lg">
            {activeTab === 'chat' ? (
              <ChatInterface 
                experts={experts}
                selectedExpert={selectedExpert}
                setSelectedExpert={setSelectedExpert}
              />
            ) : (
              <UploadInterface 
                experts={experts}
                selectedExpert={selectedExpert}
                setSelectedExpert={setSelectedExpert}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;