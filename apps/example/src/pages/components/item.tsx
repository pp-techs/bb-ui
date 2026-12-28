import { BellIcon, ChevronRightIcon, ShieldCheckIcon } from "@pp-techs/bb-ui/icons";
import { Badge } from "@pp-techs/bb-ui/components/badge";
import { Button } from "@pp-techs/bb-ui/components/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@pp-techs/bb-ui/components/item";

import { DemoSection } from "../../components/demo-section";

export function ItemPage() {
  return (
    <>
      <DemoSection
        title="Item"
        description="A flexible row with media, a title, a description and actions, in three variants."
        className="max-w-xl flex-col items-stretch"
      >
        <Item>
          <ItemMedia variant="icon">
            <ShieldCheckIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Default</ItemTitle>
            <ItemDescription>No border, no background.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button size="sm" variant="secondary">
              Review
            </Button>
          </ItemActions>
        </Item>
        <Item variant="outline">
          <ItemMedia variant="icon">
            <BellIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Outline</ItemTitle>
            <ItemDescription>A visible border.</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Badge variant="secondary">New</Badge>
          </ItemActions>
        </Item>
        <Item variant="muted" size="sm" render={<a href="#/item" />}>
          <ItemContent>
            <ItemTitle>Muted, small, as a link</ItemTitle>
          </ItemContent>
          <ItemActions>
            <ChevronRightIcon className="size-4" />
          </ItemActions>
        </Item>
      </DemoSection>
      <DemoSection
        title="Item group"
        description="Outline items inside a group collapse into one list divided by hairlines."
        className="max-w-xl flex-col items-stretch"
      >
        <ItemGroup>
          <Item variant="outline">
            <ItemContent>
              <ItemTitle>Inbox</ItemTitle>
              <ItemDescription>12 unread</ItemDescription>
            </ItemContent>
          </Item>
          <Item variant="outline">
            <ItemContent>
              <ItemTitle>Drafts</ItemTitle>
              <ItemDescription>3 saved</ItemDescription>
            </ItemContent>
          </Item>
          <ItemSeparator />
          <Item variant="outline">
            <ItemContent>
              <ItemTitle>Archive</ItemTitle>
              <ItemDescription>Older than 30 days</ItemDescription>
            </ItemContent>
          </Item>
        </ItemGroup>
      </DemoSection>
    </>
  );
}
