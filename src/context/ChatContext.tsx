"use client";

import React, { createContext, useContext, useState } from "react";

interface ChatContextValue {
  isOpen: boolean;
  openChat: (initialPrompt?: string) => void;
  closeChat: () => void;
  toggleChat: () => void;
  pendingPrompt: string | null;
  clearPendingPrompt: () => void;
}

const ChatContext = createContext<ChatContextValue>({
  isOpen: false,
  openChat: () => {},
  closeChat: () => {},
  toggleChat: () => {},
  pendingPrompt: null,
  clearPendingPrompt: () => {},
});

export const ChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);

  const openChat = (initialPrompt?: string) => {
    if (initialPrompt) setPendingPrompt(initialPrompt);
    setIsOpen(true);
  };

  const closeChat = () => setIsOpen(false);
  const toggleChat = () => setIsOpen((v) => !v);
  const clearPendingPrompt = () => setPendingPrompt(null);

  return (
    <ChatContext.Provider
      value={{ isOpen, openChat, closeChat, toggleChat, pendingPrompt, clearPendingPrompt }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => useContext(ChatContext);
