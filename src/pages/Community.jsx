import React, { useState, useEffect, useRef } from "react";
import { useChat } from "../context/ChatContext";
import { useAuth } from "../context/AuthContext";
import { Card, Button } from "../components/ui/BaseComponents";

import {
  Send,
  User,
  MessageCircle,
  Search,
  X,
  Users,
  Sparkles
} from "lucide-react";

import { motion } from "framer-motion";

export default function Community() {

  const { user } = useAuth();
  const { onlineUsers, messages, sendMessage } = useChat();

  const [selectedUser, setSelectedUser] = useState(null);
  const [messageText, setMessageText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const messagesEndRef = useRef(null);

  const userIdentifier = user?.id;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();

    if (!messageText.trim()) return;
    if (!selectedUser) return;

    sendMessage({
      sender_id: userIdentifier,
      receiver_id: selectedUser.id,
      message: messageText
    });

    setMessageText("");
  };

  const filteredUsers = (onlineUsers || []).filter(
    (u) =>
      u &&
      u.id !== userIdentifier &&
      u.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeMessages = (messages || []).filter((m) => {
    const from = m.sender_id;
    const to = m.receiver_id;

    return (
      (from === userIdentifier && to === selectedUser?.id) ||
      (from === selectedUser?.id && to === userIdentifier)
    );
  });

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-160px)]">

        {/* USERS LIST */}

        <Card className="lg:col-span-4 flex flex-col overflow-hidden rounded-[2.5rem] border-none shadow-xl bg-white">

          <div className="p-6 border-b border-slate-100">
            <h2 className="text-2xl font-black text-slate-900 mb-4">
              Community
            </h2>

            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border-none text-sm focus:ring-2 focus:ring-brand-500/20"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-2">

            {filteredUsers.length > 0 ? (
              filteredUsers.map((u) => (
                <button
                  key={u.id}
                  onClick={() => setSelectedUser(u)}
                  className={`w-full flex items-center gap-4 p-4 rounded-2xl transition ${
                    selectedUser?.id === u.id
                      ? "bg-brand-500 text-white"
                      : "hover:bg-slate-50 text-slate-700"
                  }`}
                >

                  <div className="relative">
                    <div className="h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center">
                      <User size={20} />
                    </div>

                    <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-emerald-500 border-2 border-white" />
                  </div>

                  <div className="text-left flex-1 min-w-0">
                    <p className="font-bold truncate">{u.name}</p>

                    <p className="text-[10px] uppercase tracking-widest text-slate-400">
                      {u.role}
                    </p>
                  </div>

                </button>
              ))
            ) : (
              <div className="text-center py-12">

                <div className="h-16 w-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                  <Users size={32} />
                </div>

                <p className="text-slate-400 text-sm font-medium">
                  No other users online
                </p>

              </div>
            )}
          </div>
        </Card>

        {/* CHAT WINDOW */}

        <Card className="lg:col-span-8 flex flex-col overflow-hidden rounded-[2.5rem] border-none shadow-xl bg-white">

          {selectedUser ? (
            <>
              {/* HEADER */}

              <div className="p-6 border-b border-slate-100 flex items-center justify-between">

                <div className="flex items-center gap-4">

                  <div className="h-12 w-12 rounded-xl bg-slate-100 flex items-center justify-center">
                    <User size={20} />
                  </div>

                  <div>
                    <h3 className="font-black text-slate-900">
                      {selectedUser.name}
                    </h3>

                    <span className="text-[10px] text-slate-400 uppercase">
                      Online
                    </span>
                  </div>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedUser(null)}
                >
                  <X size={20} />
                </Button>

              </div>

              {/* MESSAGES */}

              <div className="flex-1 overflow-y-auto p-6 space-y-4">

                {activeMessages.length > 0 ? (
                  activeMessages.map((m, idx) => {

                    const isMe = m.sender_id === userIdentifier;

                    return (
                      <motion.div
                        key={m.id || idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${
                          isMe ? "justify-end" : "justify-start"
                        }`}
                      >

                        <div
                          className={`max-w-[70%] p-4 rounded-2xl ${
                            isMe
                              ? "bg-brand-500 text-white"
                              : "bg-white border text-slate-700"
                          }`}
                        >

                          <p className="text-sm">{m.message}</p>

                          <p className="text-[10px] mt-2 text-slate-400">
                            {m.created_at &&
                              new Date(m.created_at).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit"
                              })}
                          </p>

                        </div>

                      </motion.div>
                    );
                  })
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center">

                    <div className="h-20 w-20 bg-brand-50 rounded-3xl flex items-center justify-center mb-6">
                      <MessageCircle size={40} />
                    </div>

                    <h4 className="text-xl font-black">
                      Start a Conversation
                    </h4>

                    <p className="text-slate-400 text-sm">
                      Send a message to {selectedUser.name}
                    </p>

                  </div>
                )}

                <div ref={messagesEndRef} />

              </div>

              {/* MESSAGE INPUT */}

              <div className="p-6 border-t">

                <form onSubmit={handleSendMessage} className="flex gap-4">

                  <input
                    type="text"
                    placeholder="Type a message..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    className="flex-1 px-6 py-4 rounded-2xl bg-slate-50"
                  />

                  <Button
                    type="submit"
                    className="bg-brand-500 text-white px-6 rounded-2xl"
                  >
                    <Send size={20} />
                  </Button>

                </form>

              </div>
            </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-12">

              <div className="relative mb-8">

                <div className="h-32 w-32 bg-slate-50 rounded-[3rem] flex items-center justify-center text-slate-200">
                  <Users size={64} />
                </div>

                <div className="absolute -top-4 -right-4 h-12 w-12 bg-brand-500 text-white rounded-2xl flex items-center justify-center rotate-12">
                  <Sparkles size={24} />
                </div>

              </div>

              <h3 className="text-3xl font-black mb-4">
                Connect with <span className="text-brand-600">Others</span>
              </h3>

              <p className="text-slate-400 text-lg max-w-md">
                Select a user from the list to start chatting.
              </p>

            </div>
          )}
        </Card>
      </div>
    </div>
  );
}