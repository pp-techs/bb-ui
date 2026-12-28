import { Card, CardContent } from "@pp-techs/bb-ui/components/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@pp-techs/bb-ui/components/carousel";

import { DemoSection } from "../../components/demo-section";

const slides = [1, 2, 3, 4, 5];

export function CarouselPage() {
  return (
    <>
      <DemoSection
        title="Carousel"
        description="Swipe, drag, use the arrow keys or the buttons to move between slides."
      >
        <Carousel className="mx-12 w-full max-w-xs">
          <CarouselContent>
            {slides.map((slide) => (
              <CarouselItem key={slide}>
                <Card className="m-1">
                  <CardContent className="flex aspect-square items-center justify-center text-4xl font-semibold">
                    {slide}
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </DemoSection>
      <DemoSection
        title="Several slides and vertical"
        description="Size the items to show more than one; `orientation` flips the axis."
        className="items-start gap-12"
      >
        <Carousel opts={{ align: "start" }} className="mx-12 w-full max-w-sm">
          <CarouselContent>
            {slides.map((slide) => (
              <CarouselItem key={slide} className="basis-1/2">
                <Card size="sm" className="m-1">
                  <CardContent className="flex aspect-video items-center justify-center text-2xl font-semibold">
                    {slide}
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
        <Carousel orientation="vertical" opts={{ align: "start" }} className="my-12 w-40">
          <CarouselContent className="h-40">
            {slides.map((slide) => (
              <CarouselItem key={slide} className="basis-full">
                <Card size="sm" className="m-1">
                  <CardContent className="flex h-full items-center justify-center text-2xl font-semibold">
                    {slide}
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </DemoSection>
    </>
  );
}
