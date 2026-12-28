import { BotIcon, StarIcon, UserIcon } from "@pp-techs/bb-ui/icons";
import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from "@pp-techs/bb-ui/components/bubble";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@pp-techs/bb-ui/components/message";

import { DemoSection } from "../../components/demo-section";

export function MessagePage() {
  return (
    <DemoSection
      title="Message"
      description="One turn in a conversation: an avatar, a header, bubbles and a footer."
      className="flex-col items-stretch"
    >
      <MessageGroup>
        <Message>
          <MessageAvatar>
            <BotIcon className="size-4" />
          </MessageAvatar>
          <MessageContent>
            <MessageHeader>Assistant</MessageHeader>
            <BubbleGroup>
              <Bubble variant="secondary">
                <BubbleContent>I looked at the failing test and found the cause.</BubbleContent>
                <BubbleReactions>
                  <StarIcon className="size-3" />1
                </BubbleReactions>
              </Bubble>
            </BubbleGroup>
            <MessageFooter>10:42</MessageFooter>
          </MessageContent>
        </Message>
        <Message align="end">
          <MessageAvatar>
            <UserIcon className="size-4" />
          </MessageAvatar>
          <MessageContent>
            <MessageHeader>You</MessageHeader>
            <Bubble align="end">
              <BubbleContent>Great, can you fix it?</BubbleContent>
            </Bubble>
            <MessageFooter>10:43</MessageFooter>
          </MessageContent>
        </Message>
      </MessageGroup>
    </DemoSection>
  );
}
