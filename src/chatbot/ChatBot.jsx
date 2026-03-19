import React, { useState, useRef, useEffect } from "react";
import api, { BASE_URL } from "../api";
import {
  Send,
  User,
  Bot,
  Trash2,
  Download,
  Bookmark,
  ExternalLink,
  X,
  MapPin,
  Building,
  Clock,
  DollarSign,
  Briefcase,
} from "lucide-react";

const Chatbot = ({ onClose }) => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const [sessionId, setSessionId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const messagesEndRef = useRef(null);

  const API_BASE_URL = `${BASE_URL}/api/chatbot`;

  useEffect(() => {
    const newSessionId = generateSessionId();
    setSessionId(newSessionId);

    setMessages([
      {
        content:
          "Hello! I'm your CareerBot AI assistant. I can help you find jobs, provide career advice, and assist with your job search. How can I help you today?",
        is_bot: true,
        timestamp: new Date().toISOString(),
        intent: "greeting",
      },
    ]);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateSessionId = () => {
    return "session_" + Math.random().toString(36).substr(2, 9);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = {
      content: inputMessage,
      is_bot: false,
      timestamp: new Date().toISOString(),
      intent: "user_message",
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsLoading(true);

    try {
      const response = await api.post("/chatbot/chat/", {
        message: inputMessage,
        session_id: sessionId,
      });

      const botMessage = {
        content: response.data.response,
        is_bot: true,
        timestamp: new Date().toISOString(),
        intent: response.data.intent,
        entities: response.data.entities,
        jobs: response.data.jobs || [],
      };

      setMessages((prev) => [...prev, botMessage]);

      if (response.data.session_id) {
        setSessionId(response.data.session_id);
      }
    } catch (error) {
      console.error("Error sending message:", error);
      const errorMessage = {
        content:
          "Sorry, I'm having trouble connecting right now. Please try again later.",
        is_bot: true,
        timestamp: new Date().toISOString(),
        intent: "error",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearConversation = async () => {
    try {
      await api.post("/api/chatbot/conversation/clear/", {
        session_id: sessionId,
      });
      setMessages([
        {
          content:
            "Conversation cleared! How can I help you with your job search today?",
          is_bot: true,
          timestamp: new Date().toISOString(),
          intent: "greeting",
        },
      ]);
    } catch (error) {
      console.error("Error clearing conversation:", error);
    }
  };

  const loadUserProfile = async () => {
    try {
      const response = await api.get(`/api/chatbot/profile/${sessionId}/`);
      setUserProfile(response.data);
    } catch (error) {
      console.error("Error loading profile:", error);
    }
  };

  const downloadChatHistory = () => {
    const chatText = messages
      .map(
        (msg) =>
          `${msg.is_bot ? "CareerBot" : "You"}: ${msg.content}\n${new Date(
            msg.timestamp
          ).toLocaleString()}\n`
      )
      .join("\n");

    const blob = new Blob([chatText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `careerbot-chat-${sessionId}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const quickReplies = [
    "Find Python developer jobs",
    "Career advice for software engineers",
    "Remote jobs in tech",
    "Help with my resume",
    "Interview preparation tips",
    "What jobs match my skills?",
  ];

  const handleQuickReply = (reply) => {
    setInputMessage(reply);
    setTimeout(() => {
      const fakeEvent = { preventDefault: () => {} };
      sendMessage(fakeEvent);
    }, 100);
  };

  // Function to handle job application
  const handleApplyJob = (job) => {
    console.log("Applying to job:", job);
    // Add your application logic here
    alert(`Applying to ${job.title} at ${job.company}`);
  };

  // Function to handle saving job
  const handleSaveJob = (job) => {
    console.log("Saving job:", job);
    // Add your save job logic here
    alert(`Saved ${job.title} to your favorites`);
  };

  return (
    <div className="w-full h-full bg-white flex flex-col overflow-hidden">
      {/* Compact Header */}
      <div className="gradient-color-btn text-white p-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <Bot size={16} />
            </div>
            <div>
              <h2 className="text-lg font-bold">CareerBot AI</h2>
              <div className="flex items-center gap-1 mt-0.5">
                <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-xs text-white/90">Online</span>
              </div>
            </div>
          </div>
          <div className="flex gap-1">
            <button
              onClick={loadUserProfile}
              className="p-2 bg-white/20 hover:bg-white/30 rounded-xl transition-colors duration-200"
              title="View Profile"
            >
              <User size={16} />
            </button>
            <button
              onClick={downloadChatHistory}
              className="p-2 bg-white/20 hover:bg-white/30 rounded-xl transition-colors duration-200"
              title="Download Chat"
            >
              <Download size={16} />
            </button>
            <button
              onClick={clearConversation}
              className="p-2 bg-white/20 hover:bg-white/30 rounded-xl transition-colors duration-200"
              title="Clear Chat"
            >
              <Trash2 size={16} />
            </button>
            {onClose && (
              <button
                onClick={onClose}
                className="p-2 bg-white/20 hover:bg-white/30 rounded-xl transition-colors duration-200"
                title="Close Chat"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden bg-gray-50 p-4">
        <div className="space-y-3">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex gap-3 animate-fade-in ${
                message.is_bot ? "" : "flex-row-reverse"
              }`}
            >
              {/* Avatar */}
              <div
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  message.is_bot
                    ? "bg-green-500 text-white"
                    : "bg-indigo-500 text-white"
                }`}
              >
                {message.is_bot ? <Bot size={16} /> : <User size={16} />}
              </div>

              {/* Message Content */}
              <div
                className={`max-w-[80%] rounded-2xl p-3 shadow-sm ${
                  message.is_bot
                    ? "bg-white text-gray-800 rounded-tl-none border border-gray-200"
                    : "bg-indigo-600 text-white rounded-tr-none"
                }`}
              >
                <div className="whitespace-pre-wrap leading-relaxed text-sm">
                  {message.content}
                </div>

                {/* Jobs Display - Enhanced Card Layout */}
                {message.jobs && message.jobs.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-dashed border-gray-300">
                    <h4 className="font-semibold text-green-700 mb-3 flex items-center gap-2 text-sm">
                      🎯 Matching Jobs ({message.jobs.length})
                    </h4>
                    <div className="space-y-3">
                      {message.jobs.map((job, jobIndex) => (
                        <div
                          key={jobIndex}
                          className="bg-white border border-gray-200 rounded-xl p-4 transition-all duration-200 hover:shadow-md hover:border-green-300"
                        >
                          {/* Job Header */}
                          <div className="flex justify-between items-start mb-3">
                            <div className="flex-1">
                              <h5 className="font-bold text-gray-900 text-base mb-1">
                                {job.title}
                              </h5>
                              <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                                <div className="flex items-center gap-1">
                                  <Building size={14} className="text-blue-500" />
                                  <span className="font-medium">{job.company}</span>
                                </div>
                                <span>•</span>
                                <div className="flex items-center gap-1">
                                  <MapPin size={14} className="text-red-500" />
                                  <span>{job.location}</span>
                                </div>
                              </div>
                            </div>
                            {job.logo && (
                              <img
                                src={job.logo}
                                alt={`${job.company} logo`}
                                className="w-10 h-10 rounded-lg object-contain"
                              />
                            )}
                          </div>

                          {/* Job Details Grid */}
                          <div className="grid grid-cols-2 gap-3 mb-3">
                            <div className="flex items-center gap-2 text-xs">
                              <Briefcase size={12} className="text-purple-500" />
                              <div>
                                <div className="text-gray-500">Type</div>
                                <div className="font-medium text-gray-800">{job.type}</div>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-2 text-xs">
                              <Clock size={12} className="text-orange-500" />
                              <div>
                                <div className="text-gray-500">Experience</div>
                                <div className="font-medium text-gray-800">
                                  {job.experience_level || "Not specified"}
                                </div>
                              </div>
                            </div>

                            {job.salary && (
                              <div className="flex items-center gap-2 text-xs">
                                <DollarSign size={12} className="text-green-500" />
                                <div>
                                  <div className="text-gray-500">Salary</div>
                                  <div className="font-medium text-green-600">
                                    {job.salary}
                                  </div>
                                </div>
                              </div>
                            )}

                            {job.posted_date && (
                              <div className="flex items-center gap-2 text-xs">
                                <Clock size={12} className="text-gray-500" />
                                <div>
                                  <div className="text-gray-500">Posted</div>
                                  <div className="font-medium text-gray-800">
                                    {job.posted_date}
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Job Description */}
                          {job.description && (
                            <div className="mb-3">
                              <p className="text-xs text-gray-600 line-clamp-2">
                                {job.description}
                              </p>
                            </div>
                          )}

                          {/* Skills/Tags */}
                          {job.skills && job.skills.length > 0 && (
                            <div className="mb-3">
                              <div className="flex flex-wrap gap-1">
                                {job.skills.slice(0, 4).map((skill, skillIndex) => (
                                  <span
                                    key={skillIndex}
                                    className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium"
                                  >
                                    {skill}
                                  </span>
                                ))}
                                {job.skills.length > 4 && (
                                  <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                                    +{job.skills.length - 4} more
                                  </span>
                                )}
                              </div>
                            </div>
                          )}

                          {/* Action Buttons */}
                          <div className="flex gap-2 pt-3 border-t border-gray-100">
                            <button
                              onClick={() => handleApplyJob(job)}
                              className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                            >
                              <ExternalLink size={14} />
                              Apply Now
                            </button>
                            <button
                              onClick={() => handleSaveJob(job)}
                              className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium border border-gray-300 transition-colors duration-200"
                              title="Save Job"
                            >
                              <Bookmark size={14} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Message Time */}
                <div
                  className={`text-xs mt-2 ${
                    message.is_bot ? "text-gray-500" : "text-indigo-200"
                  }`}
                >
                  {new Date(message.timestamp).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </div>
              </div>
            </div>
          ))}

          {/* Loading Indicator */}
          {isLoading && (
            <div className="flex gap-3 animate-fade-in">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center">
                <Bot size={16} />
              </div>
              <div className="bg-white rounded-2xl rounded-tl-none p-3 shadow-sm border border-gray-200">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-typing"></span>
                  <span
                    className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-typing"
                    style={{ animationDelay: "-0.32s" }}
                  ></span>
                  <span
                    className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-typing"
                    style={{ animationDelay: "-0.16s" }}
                  ></span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Quick Replies */}
      {messages.length <= 2 && (
        <div className="border-t border-gray-200 bg-white p-3">
          <p className="text-xs text-gray-600 mb-2 font-medium">
            Try asking me:
          </p>
          <div className="flex flex-wrap gap-1">
            {quickReplies.map((reply, index) => (
              <button
                key={index}
                onClick={() => handleQuickReply(reply)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-2 py-1 rounded-full text-xs font-medium transition-colors duration-200 border border-gray-300 hover:border-gray-400"
              >
                {reply}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      <form
        onSubmit={sendMessage}
        className="border-t border-gray-200 bg-white p-4"
      >
        <div className="flex gap-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Ask about jobs, career advice, interview tips..."
            disabled={isLoading}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 disabled:bg-gray-100 disabled:cursor-not-allowed text-sm"
          />
          <button
            type="submit"
            disabled={isLoading || !inputMessage.trim()}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white p-2 rounded-xl transition-colors duration-200 flex items-center justify-center"
          >
            <Send size={18} />
          </button>
        </div>
        <div className="flex justify-between items-center mt-2">
          <span className="text-xs text-gray-500">
            Session: {sessionId?.substring(0, 8)}...
          </span>
          <span className="text-xs text-gray-500">
            {messages.length} messages
          </span>
        </div>
      </form>

      {/* User Profile Modal */}
      {userProfile && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setUserProfile(null)}
        >
          <div
            className="bg-white rounded-2xl p-4 max-w-sm w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-gray-800 mb-3">
              Your Profile
            </h3>
            <div className="space-y-2 text-sm">
              <div className="bg-gray-50 rounded-lg p-2">
                <label className="text-xs font-medium text-gray-600">
                  Skills
                </label>
                <div className="flex flex-wrap gap-1 mt-1">
                  {userProfile.skills?.length > 0 ? (
                    userProfile.skills.slice(0, 4).map((skill, index) => (
                      <span
                        key={index}
                        className="bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded text-xs"
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500 text-xs">Not specified</span>
                  )}
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-2">
                <label className="text-xs font-medium text-gray-600">
                  Interests
                </label>
                <div className="flex flex-wrap gap-1 mt-1">
                  {userProfile.interests?.length > 0 ? (
                    userProfile.interests.slice(0, 3).map((interest, index) => (
                      <span
                        key={index}
                        className="bg-purple-100 text-purple-800 px-1.5 py-0.5 rounded text-xs"
                      >
                        {interest}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500 text-xs">Not specified</span>
                  )}
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-2">
                <label className="text-xs font-medium text-gray-600">
                  Experience Level
                </label>
                <p className="text-gray-800 mt-0.5">
                  {userProfile.experience_level || "Not specified"}
                </p>
              </div>
            </div>
            <button
              onClick={() => setUserProfile(null)}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-medium mt-4 transition-colors duration-200 text-sm"
            >
              Close Profile
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;