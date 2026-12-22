import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ModalContainer } from "@buiducnhat/better-modal";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@pp-techs/bb-ui/components/sonner";
import { TooltipProvider } from "@pp-techs/bb-ui/components/tooltip";
import { UiLabelsProvider, defaultUiLabels } from "@pp-techs/bb-ui/components/ui-labels";

import "./index.css";
import { App } from "./app";
import { applySavedDensity } from "./lib/use-density";

applySavedDensity();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* next-themes puts the `dark` class on <html>, which is what the package's tokens follow. */}
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <UiLabelsProvider labels={defaultUiLabels}>
        <TooltipProvider>
          <App />
          <ModalContainer />
          <Toaster position="top-center" />
        </TooltipProvider>
      </UiLabelsProvider>
    </ThemeProvider>
  </StrictMode>,
);
