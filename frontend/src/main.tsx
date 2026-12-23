import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AppLayout } from "./AppLayout";
import { UserProvider } from "./contexts/UserContext";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <UserProvider>
      <AppLayout />
    </UserProvider>
  </StrictMode>,
);
