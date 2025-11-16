import React, { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button.jsx";
import { Input } from "@/components/ui/input.jsx";
import { ScrollArea } from "@/components/ui/scroll-area.jsx";
import { Separator } from "@/components/ui/separator.jsx";
import { Spinner } from "@/components/ui/spinner.jsx";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar.jsx";
import {
  LogOut,
  Plus,
  Search,
  Send,
  MoreVertical,
  Menu,
  X,
} from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import MessageBubble from "@/components/MessageBubble.jsx";
import TypingIndicator from "@/components/TypingIndicator.jsx";
import { sendMessageToServer } from "@/services/chat.service.js";
import { v4 as v444 } from "uuid";
import { useNavigate } from "react-router";


const CHATS = [
  {
    id: 1,
    name: "spring boot...",
    lastMessage: "How to start Spring boot project??",
    unread: 2,
    initials: "SB",
  },
  {
    id: 2,
    name: "frontend issue...",
    lastMessage: "Why is my button not clickable?",
    unread: 10,
    initials: "FE",
  },
  {
    id: 3,
    name: "auth setup...",
    lastMessage: "How to configure JWT with Spring Security?",
    unread: 1,
    initials: "AS",
  },
  {
    id: 4,
    name: "database connection...",
    lastMessage: "Hibernate not creating tables",
    unread: 3,
    initials: "DB",
  },
  {
    id: 5,
    name: "deployment...",
    lastMessage: "How to dockerize the app?",
    unread: 0,
    initials: "DP",
  },
];

const CONVERSATION = [
  {
    id: 1,
    author: "Liza",
    text: "Hello! How can I assist you today?",
    at: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  },
];

function ChatPage() {
  const [messages, setMessages] = useState(CONVERSATION);
  const [draftMessage, setDraftMessage] = useState("");
  const endRef = useRef(null);
  const [sending, setSending] = useState(false);
  const [conversatrionId, setConversationId] = useState("");
  const [showIdModal, setShowIdModal] = useState(true);
  const [tempId, setTempId] = useState("");
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const [activeChat, setActiveChat] = useState(CHATS[0]);
  const [sidebarOpen, setSidebarOpen] = useState(false); // mobile drawer
  const [sidebarPinned] = useState(true); // desktop pin
  const [sidebarHover, setSidebarHover] = useState(false); // desktop hover expand

  // If the modal gets bypassed for any reason (e.g. programmatic navigation), ensure an id exists shortly after mount.
  useEffect(() => {
    const t = setTimeout(() => {
      if (!conversatrionId && !showIdModal) {
        setConversationId(v444());
      }
    }, 500);
    return () => clearTimeout(t);
  }, [conversatrionId, showIdModal]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function handleSendMessage() {
    const textMessage = draftMessage.trim();
    if (!textMessage || sending) return;
    // Ensure we have a conversation id before sending
    if (!conversatrionId) {
      setConversationId(v444());
    }
    setSending(true);

    // append user message immediately
    setMessages((messages) => [
      ...messages,
      {
        id: v444(),
        author: "user",
        text: textMessage,
        at: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);

    setDraftMessage("");

    try {
      const responseFromAi = await sendMessageToServer(
        textMessage,
        conversatrionId
      );
      // chat.service returns response.data already
      console.log("Response from AI:", responseFromAi);

      const botText =
        responseFromAi?.message ?? responseFromAi ?? String(responseFromAi);

      setMessages((messages) => [
        ...messages,
        {
          id: v444(),
          author: "bot",
          text: botText,
          at: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    } catch (err) {
      console.error("AI response error:", err);
      setMessages((messages) => [
        ...messages,
        {
          id: v444(),
          author: "bot",
          text: "Something went wrong while getting a response. Please try again.",
          at: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    } finally {
      setSending(false);
      inputRef.current?.focus();
    }
  }

  const sidebarCollapsed = !sidebarHover && !sidebarPinned; // collapsed when not pinned and not hovered
  const confirmId = () => {
    const trimmed = tempId.trim();
    const finalId = trimmed || v444();
    setConversationId(finalId);
    setShowIdModal(false);
  };

  const applyRandomId = () => {
    setConversationId(v444());
    setShowIdModal(false);
  };

  return (
    <div className="relative min-h-dvh">
      <div className={`flex h-dvh max-w-7xl mx-auto overflow-hidden gap-2 md:gap-4 px-2 md:px-4 bg-transparent transition-all ${
        showIdModal ? "blur-sm pointer-events-none select-none" : ""
      }`}>
      {/* Sidebar */}

      <div className="flex h-90vh rounded-3xl   ">
        <aside
          className={`p-4 hidden md:flex md:flex-col h-full my-2 rounded-xl ring-1 ring-black/5 bg-white/60 backdrop-blur-2xl shadow-sm transition-all duration-300 ease-out ${
            sidebarCollapsed ? "w-[88px]" : "w-[400px]"
          }`}
          style={{
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
          }}
          onMouseEnter={() => setSidebarHover(true)}
          onMouseLeave={() => setSidebarHover(false)}
        >
          <div className="p-3 items-center gap-2 flex pt-5">
            <Button
              size="icon"
              variant="outline"
              className="h-8 w-8 rounded-md transition-transform hover:scale-105"
              aria-label="New conversation"
            >
              <Plus size={16} />
            </Button>

            {!sidebarCollapsed && (
              <div className="relative w-full ">
                <Input
                  type="text"
                  className="h-9 pl-8 rounded-xl"
                  placeholder="Search..."
                  aria-label="Search conversations"
                />
                <Search
                  className="h-4 w-4 pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={16}
                  aria-hidden
                />
              </div>
            )}
          </div>
          <Separator />

          <ScrollArea className="flex-1 overscroll-contain">
            <ul className="p-2 space-y-1">
              {CHATS.map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => setActiveChat(c)}
                    className={`group w-full rounded-xl px-3 py-2.5 text-left transition-all duration-200 hover:bg-accent/80 hover:shadow-md hover:scale-[1.02] ${
                      activeChat.id === c.id
                        ? "bg-accent shadow-sm scale-[1.01]"
                        : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src="" alt={c.name} />
                        <AvatarFallback className="text-xs">
                          {c.initials}
                        </AvatarFallback>
                      </Avatar>
                      {!sidebarCollapsed && (
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="truncate text-sm font-medium">
                              {c.name}
                            </span>
                            {c.unread ? (
                              <span className="ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary/10 px-1 text-[10px] font-semibold text-primary shadow-sm shadow-primary/20 animate-pulse">
                                {c.unread}
                              </span>
                            ) : null}
                          </div>
                          <p className="truncate text-xs text-muted-foreground">
                            {c.lastMessage}
                          </p>
                        </div>
                      )}
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </ScrollArea>

          {/* pin/collapse control */}
          {/* <div className="p-3 mt-auto">
            <Button
              variant="outline"
              size="icon"
              className="w-8 h-8 rounded-full ml-auto block"
              onClick={() => setSidebarPinned((v) => !v)}
              aria-label={sidebarPinned ? "Collapse sidebar" : "Expand sidebar"}
            >
              {sidebarCollapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </Button>
          </div> */}
        </aside>
      </div>

      {/* Chat area */}
      <section
        className="flex flex-col flex-1 min-w-0 my-2 rounded-xl ring-1 ring-black/5 bg-white/40 backdrop-blur-xl pt-16 md:pt-0"
        style={{
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
        }}
      >
        {/* Header */}
        <div
          className="fixed md:sticky top-0 left-0 right-0 z-30 w-full 
          flex items-center justify-between gap-3 
          px-4 py-3 
          border-b border-border/40
          bg-white/70 md:bg-white/50 
          backdrop-blur-2xl backdrop-saturate-150 
          shadow-sm 
          md:rounded-t-xl 
          ring-1 ring-black/5"
          style={{
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
          }}
        >
          <div className="flex items-center gap-3 min-w-0">
            {/* Mobile: open sidebar */}
            <Button
              className="md:hidden"
              size="icon"
              variant="outline"
              aria-label="Open sidebar"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-4 w-4" />
            </Button>
            <Avatar className="h-10 w-10">
              <AvatarImage
                src={sending ? "/assets/typing.gif" : "/assets/pause.png"}
                className="rounded-3xl"
                alt={sending ? "Liza Support" : "Guest User"}
              />
              <AvatarFallback className="text-xs">LS</AvatarFallback>
            </Avatar>
            <div className="leading-tight truncate">
              <div className="text-sm font-medium truncate">Liza Support</div>
              <div className="flex items-center gap-1.5 text-xs truncate">
                {sending ? (
                  <>
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    <span className="text-green-600 font-medium">
                      Typing...
                    </span>
                  </>
                ) : (
                  <>
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    <span className="text-green-600 font-medium">Online</span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <Button
              onClick={() => navigate("/")}
              variant="ghost"
              size="icon"
              className="h-8 w-8 cursor-pointer"
              aria-label="Go home"
            >
              <LogOut className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              aria-label="More options"
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </div>
        {/* <div style={{ height: "100vh", background: "#1a1a1a" }}>
          <StaggeredMenu
            position="right"
            items={menuItems}
            socialItems={socialItems}
            displaySocials={true}
            displayItemNumbering={true}
            menuButtonColor="#fff"
            openMenuButtonColor="#fff"
            changeMenuColorOnOpen={true}
            colors={["#B19EEF", "#5227FF"]}
            logoUrl="/path-to-your-logo.svg"
            accentColor="#ff6b6b"
            onMenuOpen={() => console.log("Menu opened")}
            onMenuClose={() => console.log("Menu closed")}
          />
        </div> */}

        {/* Messages */}
        <ScrollArea className="flex-1 min-h-0 overscroll-contain bg-linear-to-b from-white via-purple-50/10 to-pink-50/10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="mx-auto w-full max-w-3xl px-4 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-6"
          >
            {messages.map((chat) => (
              <MessageBubble key={chat.id} author={chat.author} at={chat.at}>
                {chat.text}
              </MessageBubble>
            ))}
            {sending && <TypingIndicator />}
            <div ref={endRef} />
          </motion.div>
        </ScrollArea>

        {/* Composer */}
        <div
          className="border-t border-border/40 p-3 sm:p-4 bg-white/50 backdrop-blur-2xl shadow-[0_-4px_12px_rgba(0,0,0,0.03)] rounded-b-xl"
          style={{
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
          }}
        >
          <div className="mx-auto flex w-full max-w-3xl items-end gap-2 sm:gap-3">
            <Input
              ref={inputRef}
              value={draftMessage}
              onChange={(e) => setDraftMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder="Type your message…"
              className="flex-1 rounded-2xl text-sm sm:text-base h-12 sm:h-14 px-4 shadow-sm border-border/50 focus-visible:border-primary/50 transition-all"
              aria-label="Message input"
            />
            <Button
              disabled={sending}
              onClick={handleSendMessage}
              size="icon"
              className="rounded-2xl h-12 w-12 sm:h-14 sm:w-14 transition-all duration-300 hover:scale-110 active:scale-95 
bg-linear-to-br from-[#0f0f0f] via-[#1a1a1a] to-[#000000] 
text-gray-100 shadow-md shadow-black/50 
hover:shadow-xl hover:shadow-blue-500/20 
backdrop-blur-xl border border-white/10 
disabled:opacity-50 disabled:hover:scale-100"
              aria-label="Send message"
            >
              {!sending ? (
                <Send className="h-5 w-5" />
              ) : (
                <Spinner className="h-5 w-5" />
              )}
            </Button>
          </div>
          {/* safe area for iOS */}
          <div className="h-[env(safe-area-inset-bottom)]" />
        </div>
      </section>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 z-20"
          >
            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => setSidebarOpen(false)}
              aria-hidden
            />
            <motion.div
              initial={{ x: -320, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -320, opacity: 0 }}
              transition={{ type: "spring", stiffness: 280, damping: 30 }}
              className="absolute left-0 top-0 h-full w-[85%] max-w-[320px] bg-white/80 backdrop-blur-2xl border-r border-border/50 shadow-2xl flex flex-col"
              style={{
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
              }}
            >
              <div className="p-3 flex items-center justify-between">
                <div className="font-medium">Conversations</div>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close sidebar"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <Separator />
              <ScrollArea className="flex-1">
                <ul className="p-2 space-y-1">
                  {CHATS.map((c) => (
                    <li key={c.id}>
                      <button
                        onClick={() => {
                          setActiveChat(c);
                          setSidebarOpen(false);
                        }}
                        className={`w-full rounded-xl px-3 py-2 text-left transition-colors hover:bg-accent ${
                          activeChat.id === c.id ? "bg-accent" : ""
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Avatar className="h-9 w-9">
                            <AvatarImage src="" alt={c.name} />
                            <AvatarFallback className="text-xs">
                              {c.initials}
                            </AvatarFallback>
                          </Avatar>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="truncate text-sm font-medium">
                                {c.name}
                              </span>
                              {c.unread ? (
                                <span className="ml-auto inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary/10 px-1 text-[10px] font-semibold text-primary shadow-sm shadow-primary/20 animate-pulse">
                                  {c.unread}
                                </span>
                              ) : null}
                            </div>
                            <p className="truncate text-xs text-muted-foreground">
                              {c.lastMessage}
                            </p>
                          </div>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              </ScrollArea>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>

      {showIdModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" aria-hidden />
          {/* Dialog */}
          <div className="relative z-10 w-full max-w-md rounded-2xl bg-white ring-1 ring-black/10 shadow-2xl p-6 text-gray-900">
            <div className="mb-4">
              <h2 className="text-lg font-semibold">Set Conversation ID</h2>
              <p className="mt-1 text-sm text-gray-600">Enter a custom conversation ID, or continue to use a random one.</p>
            </div>
            <div className="space-y-3">
              <Input
                autoFocus
                value={tempId}
                onChange={(e) => setTempId(e.target.value)}
                placeholder="e.g. project-alpha-123"
                onKeyDown={(e) => {
                  if (e.key === "Enter") confirmId();
                  if (e.key === "Escape") applyRandomId();
                }}
              />
              <div className="flex items-center justify-end gap-2 pt-2">
                <Button variant="outline" onClick={applyRandomId} className="border-gray-300 text-gray-700 hover:bg-gray-50">
                  Use random
                </Button>
                <Button onClick={confirmId} className="bg-black text-white hover:bg-neutral-800">
                  Continue
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default ChatPage;
