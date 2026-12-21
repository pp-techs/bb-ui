import * as React from "react";

/** Screen-reader and tooltip texts the UI components render themselves. */
export type UiLabels = {
  close: string;
  clear: string;
  toggleSidebar: string;
  sidebarMobileTitle: string;
  sidebarMobileDescription: string;
  loading: string;
  copy: string;
  copied: string;
  scrollToEnd: string;
  scrollToStart: string;
  previous: string;
  next: string;
  skip: string;
  submit: string;
  previousSlide: string;
  nextSlide: string;
  goToPreviousPage: string;
  goToNextPage: string;
  morePages: string;
  more: string;
};

export const defaultUiLabels: UiLabels = {
  close: "Close",
  clear: "Clear",
  toggleSidebar: "Toggle Sidebar",
  sidebarMobileTitle: "Sidebar",
  sidebarMobileDescription: "Displays the mobile sidebar.",
  loading: "Loading",
  copy: "Copy",
  copied: "Copied",
  scrollToEnd: "Scroll to end",
  scrollToStart: "Scroll to start",
  previous: "Previous",
  next: "Next",
  skip: "Skip",
  submit: "Submit",
  previousSlide: "Previous slide",
  nextSlide: "Next slide",
  goToPreviousPage: "Go to previous page",
  goToNextPage: "Go to next page",
  morePages: "More pages",
  more: "More",
};

const UiLabelsContext = React.createContext<UiLabels>(defaultUiLabels);

/** Supplies translated texts to every UI component below it. */
function UiLabelsProvider({ labels, children }: { labels: UiLabels; children: React.ReactNode }) {
  return <UiLabelsContext value={labels}>{children}</UiLabelsContext>;
}

/** The current labels; English defaults without a provider. */
function useUiLabels(): UiLabels {
  return React.use(UiLabelsContext);
}

export { UiLabelsProvider, useUiLabels };
