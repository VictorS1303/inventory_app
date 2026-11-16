import { tv } from "tailwind-variants";

export const dialogBackdrop = tv({
  base: [
    "fixed inset-0 top-0 left-0 z-50 h-screen w-screen z-[100000000] bg-background/10 backdrop-blur-sm duration-200",
    "data-starting-style:!animate-none data-starting-style:opacity-0",
    "data-[state=open]:animate-in fade-in",
    "data-[state=closed]:animate-out data-[state=closed]:fill-mode-forwards fade-out",
  ],
});

export const dialogContent = tv({
  base: [
    "fixed top-0 left-0 z-50 translate-x-0 translate-y-0 h-full",
    "bg-transparent w-full h-screen max-w-none rounded-none border-0 p-0 shadow-none",
    "data-starting-style:!animate-none data-starting-style:opacity-0",
    "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fill-mode-forwards transition-[translate,scale,opacity] duration-200",
    "fade-in zoom-in-95 slide-in-from-bottom-2",
    "fade-out zoom-out-95 slide-out-to-bottom-2",
  ],
  variants:
  {
    variant: {
      default: 'class="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-md w-[80vw] max-w-[400px] h-fit max-h-[90vh] overflow-visible bg-transparent p-0 bg-white rounded-md bg-white p-4',
      mobile_menu_dialog_content: "relative flex flex-col gap-8 justify-center items-center w-full h-full border-0 bg-transparent p-0 shadow-none",
    }
  }
});

export const dialogCloseButton = tv({
  base: [
    "text-muted-foreground",
    "absolute top-5.5 right-5.5 rounded-sm [&>svg]:opacity-70 hover:[&>svg]:opacity-100",
    "focus-visible:ring-outline/50 transition-[color,box-shadow] outline-none focus-visible:ring-3",
  ],
});

export const dialogDescription = tv({
  base: "text-muted-foreground",
});

export const dialogFooter = tv({
  base: "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
});

export const dialogHeader = tv({
  base: "flex flex-col space-y-2 text-center sm:text-left",
});

export const dialogTitle = tv({
  base: "font-heading text-xl leading-none font-semibold tracking-tight",
});
