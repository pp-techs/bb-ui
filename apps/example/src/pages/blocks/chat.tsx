import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import {
  BotIcon,
  Download01Icon,
  FileTextIcon,
  Image01Icon,
  ArrowUp02Icon,
  AttachmentIcon,
  StarIcon,
} from "@pp-techs/bb-ui/icons";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@pp-techs/bb-ui/components/attachment";
import { Bubble, BubbleContent, BubbleReactions } from "@pp-techs/bb-ui/components/bubble";
import { Marker, MarkerContent, MarkerIcon } from "@pp-techs/bb-ui/components/marker";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@pp-techs/bb-ui/components/input-group";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from "@pp-techs/bb-ui/components/message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@pp-techs/bb-ui/components/message-scroller";
import { Spinner } from "@pp-techs/bb-ui/components/spinner";

import { DemoSection } from "../../components/demo-section";
import { chatMessages, chatReplies, type ChatMessage } from "../../data/chat";

function formatTime(date: Date) {
  return date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });
}

export function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(chatMessages);
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const replyTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const replyCount = useRef(0);

  useEffect(() => () => clearTimeout(replyTimer.current), []);

  function send(event: FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || thinking) return;
    const now = new Date();
    setMessages((current) => [
      ...current,
      { id: `u${current.length}`, role: "user", text, time: formatTime(now) },
    ]);
    setDraft("");
    setThinking(true);
    replyTimer.current = setTimeout(() => {
      const reply = chatReplies[replyCount.current % chatReplies.length];
      replyCount.current += 1;
      setMessages((current) => [
        ...current,
        { id: `a${current.length}`, role: "assistant", text: reply, time: formatTime(new Date()) },
      ]);
      setThinking(false);
    }, 1600);
  }

  // Enter sends, Shift+Enter starts a line. Enter that ends an IME word does neither.
  function sendOnEnter(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
    event.preventDefault();
    event.currentTarget.form?.requestSubmit();
  }

  return (
    <DemoSection
      title="Chat conversation"
      description="Messages, bubbles, attachments and markers in a message scroller. Send a message to get a reply."
      className="flex-col items-stretch gap-0 p-0"
    >
      <MessageScrollerProvider defaultScrollPosition="end">
        <MessageScroller className="h-[28rem]">
          <MessageScrollerViewport className="px-6">
            <MessageScrollerContent className="gap-6 py-6">
              <MessageScrollerItem>
                <Marker variant="separator">
                  <MarkerContent>Today</MarkerContent>
                </Marker>
              </MessageScrollerItem>
              {messages.map((message, index) => {
                const mine = message.role === "user";
                const startsRun = messages[index - 1]?.role !== message.role;
                return (
                  <MessageScrollerItem key={message.id} messageId={message.id} scrollAnchor={mine}>
                    <Message align={mine ? "end" : "start"}>
                      {!mine && (
                        <MessageAvatar className={startsRun ? "" : "invisible"}>
                          <BotIcon className="size-4" />
                        </MessageAvatar>
                      )}
                      <MessageContent>
                        {!mine && startsRun && <MessageHeader>Assistant</MessageHeader>}
                        {message.attachments && (
                          <AttachmentGroup className="max-w-full">
                            {message.attachments.map((file) => (
                              <Attachment key={file.name} size="sm">
                                <AttachmentMedia>
                                  {file.kind === "image" ? <Image01Icon /> : <FileTextIcon />}
                                </AttachmentMedia>
                                <AttachmentContent>
                                  <AttachmentTitle>{file.name}</AttachmentTitle>
                                  <AttachmentDescription>{file.size}</AttachmentDescription>
                                </AttachmentContent>
                                <AttachmentActions>
                                  <AttachmentAction aria-label={`Download ${file.name}`}>
                                    <Download01Icon />
                                  </AttachmentAction>
                                </AttachmentActions>
                              </Attachment>
                            ))}
                          </AttachmentGroup>
                        )}
                        <Bubble
                          variant={mine ? "default" : "secondary"}
                          align={mine ? "end" : "start"}
                          className={message.liked ? "mb-3" : undefined}
                        >
                          <BubbleContent>{message.text}</BubbleContent>
                          {message.liked && (
                            <BubbleReactions align="start">
                              <StarIcon className="size-3" />
                            </BubbleReactions>
                          )}
                        </Bubble>
                        <MessageFooter>{message.time}</MessageFooter>
                      </MessageContent>
                    </Message>
                  </MessageScrollerItem>
                );
              })}
              {thinking && (
                <MessageScrollerItem>
                  <Marker>
                    <MarkerIcon>
                      <Spinner />
                    </MarkerIcon>
                    <MarkerContent>Assistant is thinking</MarkerContent>
                  </Marker>
                </MessageScrollerItem>
              )}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>
      <form onSubmit={send} className="px-6 pb-4">
        {/* The composer floats like a card: corners of a menu, buttons with the corners of a control. */}
        <InputGroup className="rounded-xl bg-card shadow-md">
          <InputGroupTextarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={sendOnEnter}
            placeholder="Write a message"
            aria-label="Message"
            className="min-h-12 px-4 pt-3 text-base"
          />
          <InputGroupAddon align="block-end" className="justify-between px-1.5 pb-1.5">
            <InputGroupButton size="icon-sm" aria-label="Attach a file">
              <AttachmentIcon />
            </InputGroupButton>
            <InputGroupButton
              type="submit"
              variant="default"
              size="icon-sm"
              aria-label="Send"
              disabled={!draft.trim() || thinking}
            >
              <ArrowUp02Icon />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </form>
    </DemoSection>
  );
}
