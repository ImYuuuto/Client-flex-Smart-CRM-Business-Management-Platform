import { Toaster } from "sonner";

export default function AppToaster() {
  return (
    <Toaster
      position="top-right"
      theme="light"
      richColors
      closeButton
      duration={4500}
      visibleToasts={3}
      offset={20}
      mobileOffset={12}
      containerAriaLabel="Client Flex notifications"
      toastOptions={{
        classNames: {
          toast: "!rounded-xl !font-sans !shadow-sm",
          title: "!text-sm !font-medium",
        },
        closeButtonAriaLabel: "Dismiss notification",
      }}
    />
  );
}
