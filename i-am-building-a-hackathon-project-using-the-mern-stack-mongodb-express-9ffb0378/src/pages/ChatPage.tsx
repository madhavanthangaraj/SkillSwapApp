import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/services/api';
import { Message } from '@/types';
import ChatBubble from '@/components/ChatBubble';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, Loader2 } from 'lucide-react';

const ChatPage = () => {
  const { requestId } = useParams<{ requestId: string }>();
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (requestId) {
      api.getMessages(requestId).then(m => { setMessages(m); setLoading(false); });
    }
  }, [requestId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !user || !requestId) return;
    const newMsg = await api.sendMessage({
      sender: user._id,
      receiver: user._id === '1' ? '2' : '1', // Demo: chat partner
      requestId,
      text: input,
      timestamp: new Date().toISOString(),
    });
    setMessages([...messages, newMsg]);
    setInput('');
  };

  return (
    <div className="container mx-auto flex h-[calc(100vh-4rem)] max-w-2xl flex-col px-4 py-4">
      {/* Header */}
      <div className="rounded-t-xl border border-border bg-card px-4 py-3 shadow-card">
        <h2 className="font-display font-semibold text-foreground">Exchange Chat</h2>
        <p className="text-xs text-muted-foreground">Request #{requestId}</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto border-x border-border bg-background p-4">
        {loading ? (
          <div className="flex h-full items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
        ) : messages.length === 0 ? (
          <p className="text-center text-sm text-muted-foreground">No messages yet. Start the conversation!</p>
        ) : (
          <div className="space-y-3">
            {messages.map(m => (
              <ChatBubble key={m._id} message={m} isOwn={m.sender === user?._id} />
            ))}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* Input */}
      <div className="flex gap-2 rounded-b-xl border border-t-0 border-border bg-card p-3">
        <Input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type a message..."
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          className="flex-1"
        />
        <Button size="icon" onClick={handleSend} disabled={!input.trim()}>
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default ChatPage;
