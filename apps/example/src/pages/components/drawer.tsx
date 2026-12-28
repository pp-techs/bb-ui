import { Button } from "@pp-techs/bb-ui/components/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@pp-techs/bb-ui/components/drawer";

import { DemoSection } from "../../components/demo-section";

const directions = ["down", "up", "left", "right"] as const;

export function DrawerPage() {
  return (
    <>
      <DemoSection
        title="Drawer"
        description="A swipeable panel; `swipeDirection` picks the edge and the gesture that dismisses it."
      >
        {directions.map((direction) => (
          <Drawer key={direction} swipeDirection={direction} showSwipeHandle>
            <DrawerTrigger render={<Button variant="secondary" className="capitalize" />}>
              {direction}
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Move goal</DrawerTitle>
                <DrawerDescription>Swipe {direction} or press Escape to dismiss.</DrawerDescription>
              </DrawerHeader>
              <div className="p-4 text-sm text-muted-foreground">Set your daily activity goal.</div>
              <DrawerFooter>
                <Button>Submit</Button>
                <DrawerClose render={<Button variant="secondary" />}>Cancel</DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        ))}
      </DemoSection>
      <DemoSection
        title="Snap points"
        description="`snapPoints` lets the drawer rest at several heights."
      >
        <Drawer snapPoints={[0.4, 1]} showSwipeHandle>
          <DrawerTrigger render={<Button variant="secondary" />}>
            Open with snap points
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Snap points</DrawerTitle>
              <DrawerDescription>Drag the handle to resize.</DrawerDescription>
            </DrawerHeader>
            <div className="p-4 text-sm text-muted-foreground">
              The drawer first opens at 40% and can be dragged to full height.
            </div>
          </DrawerContent>
        </Drawer>
      </DemoSection>
    </>
  );
}
