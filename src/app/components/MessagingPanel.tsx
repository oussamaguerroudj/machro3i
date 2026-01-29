import { motion } from "motion/react";
import { Send, MessageCircle, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import { useState } from "react";
import { mockMessages, Message } from "../data/mockData";

interface MessagingPanelProps {
  onClose?: () => void;
  isFullPage?: boolean;
}

export function MessagingPanel({ onClose, isFullPage = false }: MessagingPanelProps) {
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [newMessage, setNewMessage] = useState("");
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);

  const handleSend = () => {
    if (newMessage.trim() && selectedConversation) {
      const message: Message = {
        id: `m${Date.now()}`,
        senderId: "user",
        senderName: "Vous",
        content: newMessage,
        timestamp: new Date().toISOString(),
        isRead: true
      };
      setMessages([...messages, message]);
      setNewMessage("");
    }
  };

  const conversations = messages.reduce((acc, msg) => {
    if (!acc.find(m => m.senderId === msg.senderId)) {
      acc.push(msg);
    }
    return acc;
  }, [] as Message[]);

  const currentMessages = selectedConversation
    ? messages.filter(m => m.senderId === selectedConversation || m.senderId === "user")
    : [];

  const content = (
    <div className={`${isFullPage ? 'max-w-7xl mx-auto px-4 py-8' : ''}`}>
      <Card className={isFullPage ? '' : 'h-[600px]'}>
        <CardHeader className="border-b border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-primary" />
              <CardTitle>Messages</CardTitle>
            </div>
            {!isFullPage && onClose && (
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="w-5 h-5" />
              </Button>
            )}
          </div>
        </CardHeader>

        <div className="grid md:grid-cols-3 h-[calc(100%-80px)]">
          {/* Conversations List */}
          <div className="border-r border-border">
            <ScrollArea className="h-full">
              <div className="p-2">
                {conversations.map((conversation) => (
                  <motion.button
                    key={conversation.id}
                    whileHover={{ backgroundColor: "rgba(139, 90, 60, 0.05)" }}
                    onClick={() => setSelectedConversation(conversation.senderId)}
                    className={`w-full p-4 text-left rounded-lg transition-colors ${
                      selectedConversation === conversation.senderId
                        ? "bg-primary/10 border border-primary/20"
                        : "hover:bg-accent"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-semibold text-primary">
                          {conversation.senderName.charAt(0)}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-semibold truncate">{conversation.senderName}</p>
                          {!conversation.isRead && (
                            <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground truncate">
                          {conversation.content}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {new Date(conversation.timestamp).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Message Thread */}
          <div className="md:col-span-2 flex flex-col">
            {selectedConversation ? (
              <>
                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-4">
                    {currentMessages.map((message, idx) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className={`flex ${message.senderId === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[70%] rounded-lg p-3 ${
                            message.senderId === "user"
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted"
                          }`}
                        >
                          <p className="text-sm">{message.content}</p>
                          <p className={`text-xs mt-1 ${
                            message.senderId === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                          }`}>
                            {new Date(message.timestamp).toLocaleTimeString('fr-FR', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </ScrollArea>

                <div className="p-4 border-t border-border">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Tapez votre message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleSend()}
                      className="bg-input-background"
                    />
                    <Button onClick={handleSend} size="icon">
                      <Send className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Sélectionnez une conversation</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );

  if (isFullPage) {
    return content;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl"
      >
        {content}
      </motion.div>
    </motion.div>
  );
}
