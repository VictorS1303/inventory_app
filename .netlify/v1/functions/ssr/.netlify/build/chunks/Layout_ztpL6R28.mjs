import { J as AstroError, h as InvalidComponentArgs } from "./errors-data_D6aZkh-V.mjs";
import { D as generateCspDigest, g as createRenderInstruction, h as renderHead, m as maybeRenderHead, n as templateEnter, o as renderComponent, p as renderTemplate, r as templateExit, t as spreadAttributes, u as renderSlot, x as unescapeHTML, y as addAttribute } from "./server_C5rgh8w6.mjs";
import "./sequence_DOmIWfwU.mjs";
import { t as createAstro } from "./compiler_DZMPmd6V.mjs";
import { n as slugifyUserName } from "./slug_converter_Trd-z775.mjs";
import { tv } from "tailwind-variants";
// node_modules/@astrojs/runtime/dist/internal/server/astro-component.js
function validateArgs(args) {
	if (args.length !== 3) return false;
	if (!args[0] || typeof args[0] !== "object") return false;
	return true;
}
function baseCreateComponent(cb, moduleId, propagation) {
	const name = moduleId?.split("/").pop()?.replace(".astro", "") ?? "";
	const fn = (...args) => {
		if (!validateArgs(args)) throw new AstroError({
			...InvalidComponentArgs,
			message: InvalidComponentArgs.message(name)
		});
		return cb(...args);
	};
	Object.defineProperty(fn, "name", {
		value: name,
		writable: false
	});
	fn.isAstroComponentFactory = true;
	fn.moduleId = moduleId;
	fn.propagation = propagation;
	return fn;
}
function createComponentWithOptions(opts) {
	return baseCreateComponent(opts.factory, opts.moduleId, opts.propagation);
}
function createComponent(arg1, moduleId, propagation) {
	if (typeof arg1 === "function") return baseCreateComponent(arg1, moduleId, propagation);
	else return createComponentWithOptions(arg1);
}
// node_modules/@astrojs/runtime/dist/internal/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// src/lib/utils/sizes.ts
var sizes = {
	xs: "text-xs md:text-xs",
	sm: "text-sm md:text-base",
	base: "text-base md:text-lg",
	lg: "text-lg md:text-xl",
	xl: "text-xl md:text-2xl",
	"2xl": "text-2xl md:text-3xl",
	"3xl": "text-3xl md:text-4xl",
	"4xl": "text-4xl md:text-5xl",
	"5xl": "text-6xl md:text-7xl"
};
// src/components/headings/Heading.astro
createAstro("https://astro.build");
var $$Heading = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Heading;
	const { as: Tag = "h2", size = "base", variant, class: className, id, ...rest } = Astro.props;
	const variantClass = variant ? {
		heading_primary: "text-(--secondary-color)",
		overview_card_heading: "text-(--secondary-color) whitespace-nowrap font-semibold uppercase text-center",
		user_single_view_card_heading: "text-(--secondary-color) whitespace-nowrap font-semibold text-center",
		overview_card_sub_heading: "text-(--tertiary-color) text-center font-semibold",
		single_view_card_heading: "text-(--secondary-color) font-semibold",
		form_heading: "text-(--secondary-color) text-center uppercase font-semibold tracking-wide mb-6 mt-8",
		product_stock_page_heading: "text-(--secondary-color) uppercase font-semibold"
	}[variant] : "";
	return renderTemplate`${maybeRenderHead($$result)}<header>${renderComponent($$result, "Tag", Tag, {
		"class": `${sizes[size]} ${variantClass} ${className ?? ""}`,
		"id": id,
		...rest
	}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["review_author_name"])}${renderSlot($$result, $$slots["review_author_proffession"])}${renderSlot($$result, $$slots["default"])}` })}</header>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/headings/Heading.astro", void 0);
// node_modules/@starwind-ui/astro/src/dialog/DialogBackdrop.astro
createAstro("https://astro.build");
var $$DialogBackdrop = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DialogBackdrop;
	const { ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} data-sw-dialog-overlay data-state="closed" hidden>${renderSlot($$result, $$slots["default"])}</div>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/dialog/DialogBackdrop.astro", void 0);
// node_modules/@starwind-ui/astro/src/dialog/DialogClose.astro
createAstro("https://astro.build");
var $$DialogClose$1 = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DialogClose$1;
	const { asChild = false, ...rest } = Astro.props;
	return renderTemplate`${asChild ? renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} data-sw-dialog-close data-as-child>${renderSlot($$result, $$slots["default"])}</div>` : renderTemplate`<button${spreadAttributes(rest)} type="button" data-sw-dialog-close>${renderSlot($$result, $$slots["default"])}</button>`}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/dialog/DialogClose.astro", void 0);
// node_modules/@starwind-ui/astro/src/dialog/DialogDescription.astro
createAstro("https://astro.build");
var $$DialogDescription = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DialogDescription;
	const { ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<p${spreadAttributes(rest)} data-sw-dialog-description>${renderSlot($$result, $$slots["default"])}</p>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/dialog/DialogDescription.astro", void 0);
// node_modules/@starwind-ui/astro/src/dialog/DialogPopup.astro
createAstro("https://astro.build");
var $$DialogPopup = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DialogPopup;
	const { ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<dialog${spreadAttributes(rest)} data-sw-dialog-content data-state="closed">${renderSlot($$result, $$slots["default"])}</dialog>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/dialog/DialogPopup.astro", void 0);
// node_modules/@starwind-ui/astro/src/dialog/DialogRoot.astro
createAstro("https://astro.build");
var $$DialogRoot = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DialogRoot;
	const { defaultOpen = false, closeOnEscape = true, closeOnOutsideInteract = true, modal = true, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} data-sw-dialog${addAttribute(defaultOpen ? "true" : void 0, "data-default-open")}${addAttribute(closeOnEscape ? "true" : "false", "data-close-on-escape")}${addAttribute(closeOnOutsideInteract ? "true" : "false", "data-close-on-outside-interact")}${addAttribute(modal ? "true" : "false", "data-modal")}${addAttribute(defaultOpen ? "open" : "closed", "data-state")}>${renderSlot($$result, $$slots["default"])}</div>${renderScript($$result, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/dialog/DialogRoot.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/dialog/DialogRoot.astro", void 0);
// node_modules/@starwind-ui/astro/src/dialog/DialogTitle.astro
createAstro("https://astro.build");
var $$DialogTitle = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DialogTitle;
	const { ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<h2${spreadAttributes(rest)} data-sw-dialog-title>${renderSlot($$result, $$slots["default"])}</h2>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/dialog/DialogTitle.astro", void 0);
// node_modules/@starwind-ui/astro/src/dialog/DialogTrigger.astro
createAstro("https://astro.build");
var $$DialogTrigger$1 = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DialogTrigger$1;
	const { asChild = false, targetId, ...rest } = Astro.props;
	return renderTemplate`${asChild ? renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} data-sw-dialog-trigger data-as-child aria-haspopup="dialog"${addAttribute(targetId, "data-sw-dialog-target-id")} data-state="closed">${renderSlot($$result, $$slots["default"])}</div>` : renderTemplate`<button${spreadAttributes(rest)} type="button" data-sw-dialog-trigger aria-haspopup="dialog"${addAttribute(targetId, "data-sw-dialog-target-id")} data-state="closed">${renderSlot($$result, $$slots["default"])}</button>`}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/dialog/DialogTrigger.astro", void 0);
// node_modules/@starwind-ui/astro/src/dialog/index.ts
/**
* Generated by scripts/portable-runtime/generate-astro-wrappers.ts.
* Do not edit by hand; update the contract/template instead.
*/
var Dialog = {
	Root: $$DialogRoot,
	Trigger: $$DialogTrigger$1,
	Backdrop: $$DialogBackdrop,
	Popup: $$DialogPopup,
	Title: $$DialogTitle,
	Description: $$DialogDescription,
	Close: $$DialogClose$1
};
// src/components/starwind/dialog/Dialog.astro
createAstro("https://astro.build");
var $$Dialog = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Dialog;
	const { defaultOpen = false, closeOnEscape = true, closeOnOutsideInteract = true, modal = true, class: className, ...rest } = Astro.props;
	const rootClassName = className;
	return renderTemplate`${renderComponent($$result, "DialogPrimitive.Root", Dialog.Root, {
		"class": rootClassName,
		"defaultOpen": defaultOpen,
		"closeOnEscape": closeOnEscape,
		"closeOnOutsideInteract": closeOnOutsideInteract,
		"modal": modal,
		...rest,
		"data-slot": "dialog"
	}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/starwind/dialog/Dialog.astro", void 0);
// src/components/starwind/dialog/DialogClose.astro
createAstro("https://astro.build");
var $$DialogClose = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DialogClose;
	const { asChild = false, class: className, ...rest } = Astro.props;
	const closeClassName = className;
	return renderTemplate`${renderComponent($$result, "DialogPrimitive.Close", Dialog.Close, {
		"asChild": asChild,
		"class": closeClassName,
		...rest,
		"data-slot": "dialog-close"
	}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"], renderTemplate`Close`)}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/starwind/dialog/DialogClose.astro", void 0);
// src/components/starwind/dialog/variants.ts
var dialogBackdrop = tv({ base: [
	"fixed inset-0 top-0 left-0 z-50 h-screen w-screen z-[100000000] bg-background/10 backdrop-blur-sm duration-200",
	"data-starting-style:!animate-none data-starting-style:opacity-0",
	"data-[state=open]:animate-in fade-in",
	"data-[state=closed]:animate-out data-[state=closed]:fill-mode-forwards fade-out"
] });
var dialogContent = tv({
	base: [
		"fixed top-0 left-0 z-50 translate-x-0 translate-y-0 h-full",
		"bg-transparent w-full h-screen max-w-none rounded-none border-0 p-0 shadow-none",
		"data-starting-style:!animate-none data-starting-style:opacity-0",
		"data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fill-mode-forwards transition-[translate,scale,opacity] duration-200",
		"fade-in zoom-in-95 slide-in-from-bottom-2",
		"fade-out zoom-out-95 slide-out-to-bottom-2"
	],
	variants: { variant: {
		default: "class=\"fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-md w-[80vw] max-w-[400px] h-fit max-h-[90vh] overflow-visible bg-transparent p-0 bg-white rounded-md bg-white p-4",
		mobile_menu_dialog_content: "relative flex flex-col gap-8 justify-center items-center w-full h-full border-0 bg-transparent p-0 shadow-none"
	} }
});
tv({ base: [
	"text-muted-foreground",
	"absolute top-5.5 right-5.5 rounded-sm [&>svg]:opacity-70 hover:[&>svg]:opacity-100",
	"focus-visible:ring-outline/50 transition-[color,box-shadow] outline-none focus-visible:ring-3"
] });
tv({ base: "text-muted-foreground" });
tv({ base: "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end" });
tv({ base: "flex flex-col space-y-2 text-center sm:text-left" });
tv({ base: "font-heading text-xl leading-none font-semibold tracking-tight" });
// src/components/starwind/dialog/DialogContent.astro
createAstro("https://astro.build");
var $$DialogContent = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DialogContent;
	const { variant, class: className, ...rest } = Astro.props;
	return renderTemplate`${renderSlot($$result, $$slots["backdrop"], renderTemplate`${renderComponent($$result, "DialogPrimitive.Backdrop", Dialog.Backdrop, {
		"class": dialogBackdrop(),
		"data-state": "closed",
		"hidden": true,
		"data-slot": "dialog-backdrop"
	})}`)}${renderComponent($$result, "DialogPrimitive.Popup", Dialog.Popup, {
		"class": dialogContent({
			variant,
			class: className
		}),
		"data-state": "closed",
		...rest,
		"data-slot": "dialog-content"
	}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/starwind/dialog/DialogContent.astro", void 0);
// src/components/starwind/dialog/DialogDescription.astro
createAstro("https://astro.build");
// src/components/starwind/dialog/DialogFooter.astro
createAstro("https://astro.build");
// src/components/starwind/dialog/DialogHeader.astro
createAstro("https://astro.build");
// src/components/starwind/dialog/DialogTitle.astro
createAstro("https://astro.build");
// src/components/starwind/dialog/DialogTrigger.astro
createAstro("https://astro.build");
var $$DialogTrigger = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DialogTrigger;
	const { asChild = false, targetId, class: className, ...rest } = Astro.props;
	const triggerClassName = className;
	return renderTemplate`${renderComponent($$result, "DialogPrimitive.Trigger", Dialog.Trigger, {
		"asChild": asChild,
		"class": triggerClassName,
		"targetId": targetId,
		...rest,
		"data-slot": "dialog-trigger"
	}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/starwind/dialog/DialogTrigger.astro", void 0);
// node_modules/@starwind-ui/astro/src/button/ButtonRoot.astro
createAstro("https://astro.build");
var $$ButtonRoot = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ButtonRoot;
	const { type = "button", disabled = false, focusableWhenDisabled = false, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<button${spreadAttributes(rest)}${addAttribute(focusableWhenDisabled ? "true" : void 0, "data-focusable-when-disabled")}${addAttribute(disabled ? "" : void 0, "data-disabled")}${addAttribute(disabled && focusableWhenDisabled ? "true" : void 0, "aria-disabled")}${addAttribute(disabled && !focusableWhenDisabled, "disabled")}${addAttribute(type, "type")} data-sw-button>${renderSlot($$result, $$slots["default"])}</button>${renderScript($$result, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/button/ButtonRoot.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/button/ButtonRoot.astro", void 0);
// node_modules/@starwind-ui/astro/src/button/index.ts
/**
* Generated by scripts/portable-runtime/generate-astro-wrappers.ts.
* Do not edit by hand; update the contract/template instead.
*/
var Button = { Root: $$ButtonRoot };
// src/components/starwind/button/variants.ts
var button = tv({
	variants: {
		variant: {
			default: "bg-foreground text-background hover:bg-foreground/90 focus-visible:ring-outline/50",
			primary: "bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-primary/50",
			secondary: "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] focus-visible:ring-secondary/50",
			outline: "dark:border-input focus-visible:ring-outline/50 bg-background dark:bg-input/30 focus-visible:border-outline hover:bg-muted dark:hover:bg-input/50 hover:text-foreground border shadow-xs",
			ghost: "hover:bg-muted hover:text-foreground focus-visible:ring-outline/50",
			info: "bg-info text-info-foreground hover:bg-info/90 focus-visible:ring-info/50",
			success: "bg-success text-success-foreground hover:bg-success/90 focus-visible:ring-success/50",
			warning: "bg-warning text-warning-foreground hover:bg-warning/90 focus-visible:ring-warning/50",
			error: "bg-error text-error-foreground hover:bg-error/90 focus-visible:ring-error/50",
			button_secondary: "bg-(--secondary-color) h-fit w-fit p-3 rounded-md text-(--primary-color)",
			dialog_action_button_secondary: "bg-(--secondary-color) text-(--primary-color) h-[35px] w-full p-3",
			text_link: "text-(--secondary-color) bg-transparent m-0 w-fit border-b-1 border-(--secondary-color) rounded-none",
			back_button: "text-(--tertiary-color) border-b-1 border-(--tertiary-color) rounded-none p-0 px-0 py-0 m-0 mx-0 my-0 w-fit h-fit",
			action_button: "text-(--primary-color) bg-(--secondary-color) h-fit w-fit",
			menu_open_button: "cursor-pointer bg-transparent",
			menu_link: "text-(--secondary-color) uppercase font-semibold tracking-wide",
			menu_link_lg: "text-(--secondary-color) uppercase font-semibold tracking-wide",
			menu_link_xl: "text-(--secondary-color) uppercase font-semibold tracking-wide",
			close_x_button: "absolute top-4 right-4 bg-(--secondary-color) h-[30px] w-[30px] mb-6",
			edit_button: "bg-transparent text-(--tertiary-color) border-b-1 border-(--tertiary-color) h-fit w-fit p-0 px-0 py-0 m-0 mx-0 my-0 min-h-0 min-w-0 whitespace-nowrap",
			submit_button: "bg-(--secondary-color) mt-2 h-fit w-full text-(--primary-color) uppercase font-semibold tracking-wide rounded-md mt-4"
		},
		size: {
			xs: "h-fit w-fit text-sm",
			sm: "h-9 text-sm has-[>svg]:px-3 [&_svg:not([class*='size-'])]:size-3.5",
			md: "h-11 text-base [&_svg:not([class*='size-'])]:size-4.5",
			lg: "h-12 px-8 text-lg has-[>svg]:px-6 [&_svg:not([class*='size-'])]:size-5",
			"icon-sm": "size-9 [&_svg:not([class*='size-'])]:size-3.5",
			icon: "size-11 [&_svg:not([class*='size-'])]:size-4.5",
			"icon-lg": "size-12 [&_svg:not([class*='size-'])]:size-5",
			submit_button: "h-fit",
			menu_link: "text-(--secondary-color) uppercase text-3xl",
			menu_link_lg: "text-(--secondary-color) uppercase text-4xl",
			menu_link_xl: "text-(--secondary-color) uppercase text-5xl",
			edit_button_sm: "p-0 m-0 text-sm",
			delete_button_sm: "p-0 m-0 text-sm"
		}
	},
	compoundVariants: [
		{
			variant: [
				"menu_link",
				"menu_link_lg",
				"menu_link_xl"
			],
			class: "h-fit w-fit p-0 text-3xl"
		},
		{
			variant: "menu_link_lg",
			class: "text-4xl"
		},
		{
			variant: "menu_link_xl",
			class: "text-5xl"
		}
	],
	defaultVariants: {
		variant: "default",
		size: "md"
	}
});
// src/components/starwind/button/Button.astro
createAstro("https://astro.build");
var $$Button = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Button;
	const { variant, size, as: buttonAs, href, disabled = false, focusableWhenDisabled, "data-slot": dataSlot = "button", tabindex, class: className, ...rest } = Astro.props;
	return renderTemplate`${buttonAs === "a" || href !== void 0 ? renderTemplate`${maybeRenderHead($$result)}<a${spreadAttributes(rest)}${addAttribute(button({
		variant,
		size,
		class: className
	}), "class")}${addAttribute(disabled ? void 0 : href, "href")}${addAttribute(disabled ? "true" : void 0, "aria-disabled")}${addAttribute(disabled ? "" : void 0, "data-disabled")}${addAttribute(disabled ? -1 : tabindex, "tabindex")}${addAttribute(dataSlot, "data-slot")}>${renderSlot($$result, $$slots["default"])}</a>` : renderTemplate`${renderComponent($$result, "ButtonPrimitive.Root", Button.Root, {
		"class": button({
			variant,
			size,
			class: className
		}),
		"disabled": disabled,
		"focusableWhenDisabled": focusableWhenDisabled,
		...rest,
		"data-slot": dataSlot
	}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}`}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/starwind/button/Button.astro", void 0);
// src/components/buttons/DialogCloseXButton.astro
createAstro("https://astro.build");
var $$DialogCloseXButton = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DialogCloseXButton;
	const { id, className, icon = "fas fa-xmark text-(--primary-color) text-lg" } = Astro.props;
	return renderTemplate`${renderComponent($$result, "DialogClose", $$DialogClose, { "asChild": true }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"id": id,
		"class": `${className ?? ""} rounded-md`,
		"variant": "close_x_button",
		"size": "sm"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<i${addAttribute(icon, "class")}></i>` })}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/buttons/DialogCloseXButton.astro", void 0);
// src/components/paragraphs/Paragraph.astro
createAstro("https://astro.build");
var $$Paragraph = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Paragraph;
	const { size = "base", class: className, id, ...rest } = Astro.props;
	const sizes = {
		xs: "text-xs md:text-xs",
		sm: "text-sm md:text-sm",
		base: "text-base md:text-lg",
		lg: "text-lg md:text-xl",
		xl: "text-xl md:text-2xl",
		"2xl": "text-xl md:text-3xl"
	};
	const variants = {
		body: "",
		hero: "block text-white mt-2",
		lead: "font-medium text-gray-700",
		small: "text-sm text-gray-600",
		muted: "text-gray-500",
		confirm_dialog_text: "text-lg text-(--secondary-color) text-center",
		auth_paragraph_text: "absolute left-1/2 -translate-x-1/2 mt-4 whitespace-nowrap self-center text-(--secondary-color) font-semibold"
	};
	const { variant } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<p${addAttribute(`${sizes[size]} ${className ?? ""} ${variants[variant]}`, "class")}${addAttribute(id, "id")}${spreadAttributes(rest)}>${renderSlot($$result, $$slots["default"])}</p>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/paragraphs/Paragraph.astro", void 0);
// src/components/dialogs/LogOutDialog.astro
createAstro("https://astro.build");
var $$LogOutDialog = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$LogOutDialog;
	const { user } = Astro.locals;
	const username = user?.user_name;
	return renderTemplate`${renderComponent($$result, "Dialog", $$Dialog, {
		"id": "log_out_dialog",
		"defaultOpen": false
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogTrigger", $$DialogTrigger, { "asChild": true }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"variant": "menu_link_lg",
		"id": "logout_dialog_open_button",
		"S": true,
		"data-user-name": username
	}, { "default": ($$result) => renderTemplate`
      Log Out
    ` })}` })}${renderComponent($$result, "DialogContent", $$DialogContent, { "variant": "default" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogCloseXButton", $$DialogCloseXButton, {})}${renderComponent($$result, "DialogTitle", $$DialogTitle, { "class": "text-center uppercase" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Heading", $$Heading, {
		"as": "h3",
		"size": "md",
		"class": "mt-6",
		"variant": "form_heading"
	}, { "default": ($$result) => renderTemplate`
        Log out ${maybeRenderHead($$result)}<span data-user-name-logout-heading></span>` })}` })}${renderComponent($$result, "Paragraph", $$Paragraph, {
		"class": "text-center mt-2",
		"variant": "lead"
	}, { "default": ($$result) => renderTemplate`
      Are you sure you want to log out from your account,${" "}<span data-user-name-logout-text></span>?
    ` })}<div class="action-buttons-container mt-10 flex justify-center gap-4">${renderComponent($$result, "DialogClose", $$DialogClose, { "asChild": true }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"class": "w-full uppercase font-semibold",
		"variant": "button_secondary"
	}, { "default": ($$result) => renderTemplate`
          Cancel
        ` })}` })}${renderComponent($$result, "Button", $$Button, {
		"class": "w-full uppercase font-semibold",
		"id": "confirm_logout_button",
		"variant": "button_secondary"
	}, { "default": ($$result) => renderTemplate`
        Log Out
      ` })}</div>` })}` })}${renderScript($$result, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/dialogs/LogOutDialog.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/dialogs/LogOutDialog.astro", void 0);
// src/components/dialogs/MenuDialog.astro
createAstro("https://astro.build");
var $$MenuDialog = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$MenuDialog;
	const user = Astro.locals.user;
	const slug = slugifyUserName(user?.user_name);
	return renderTemplate`${renderComponent($$result, "Dialog", $$Dialog, {
		"class": "z-[10000]",
		"id": "menu-dialog"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogContent", $$DialogContent, { "variant": "mobile_menu_dialog_content" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogCloseXButton", $$DialogCloseXButton, { "variant": "menu_close_button" })}${renderComponent($$result, "Button", $$Button, {
		"variant": "menu_link_lg",
		"as": "a",
		"href": `/users/${slug}`
	}, { "default": ($$result) => renderTemplate`
      Profile
    ` })}${renderComponent($$result, "LogOutDialog", $$LogOutDialog, {})}` })}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/dialogs/MenuDialog.astro", void 0);
// node_modules/@starwind-ui/astro/src/toast/ToastAction.astro
createAstro("https://astro.build");
var $$ToastAction = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ToastAction;
	const { ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<button${spreadAttributes(rest)} type="button" data-sw-toast-action>${renderSlot($$result, $$slots["default"])}</button>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/toast/ToastAction.astro", void 0);
// node_modules/@starwind-ui/astro/src/toast/ToastClose.astro
createAstro("https://astro.build");
var $$ToastClose = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ToastClose;
	const { ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<button${spreadAttributes(rest)} type="button" data-sw-toast-close aria-label="Close notification">${renderSlot($$result, $$slots["default"])}</button>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/toast/ToastClose.astro", void 0);
// node_modules/@starwind-ui/astro/src/toast/ToastContent.astro
createAstro("https://astro.build");
var $$ToastContent = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ToastContent;
	const { ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} data-sw-toast-content>${renderSlot($$result, $$slots["default"])}</div>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/toast/ToastContent.astro", void 0);
// node_modules/@starwind-ui/astro/src/toast/ToastDescription.astro
createAstro("https://astro.build");
var $$ToastDescription = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ToastDescription;
	const { ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} data-sw-toast-description>${renderSlot($$result, $$slots["default"])}</div>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/toast/ToastDescription.astro", void 0);
// node_modules/@starwind-ui/astro/src/toast/ToastRoot.astro
createAstro("https://astro.build");
var $$ToastRoot = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ToastRoot;
	const { variant = "default", ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} data-sw-toast-root data-state="open"${addAttribute(variant, "data-variant")} role="dialog" aria-modal="false">${renderSlot($$result, $$slots["default"])}</div>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/toast/ToastRoot.astro", void 0);
// node_modules/@starwind-ui/astro/src/toast/ToastTemplate.astro
createAstro("https://astro.build");
var $$ToastTemplate = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ToastTemplate;
	const { variant = "default" } = Astro.props;
	return renderTemplate`<template${addAttribute(variant, "data-sw-toast-template")}>${templateEnter($$result)}${renderSlot($$result, $$slots["default"])}${templateExit($$result)}</template>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/toast/ToastTemplate.astro", void 0);
// node_modules/@starwind-ui/astro/src/toast/ToastTitle.astro
createAstro("https://astro.build");
var $$ToastTitle = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ToastTitle;
	const { ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} data-sw-toast-title>${renderSlot($$result, $$slots["default"])}</div>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/toast/ToastTitle.astro", void 0);
// node_modules/@starwind-ui/astro/src/toast/ToastTitleText.astro
createAstro("https://astro.build");
var $$ToastTitleText = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ToastTitleText;
	const { ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<span${spreadAttributes(rest)} data-sw-toast-title-text>${renderSlot($$result, $$slots["default"])}</span>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/toast/ToastTitleText.astro", void 0);
// node_modules/@starwind-ui/astro/src/toast/ToastViewport.astro
createAstro("https://astro.build");
var $$ToastViewport = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ToastViewport;
	const { duration = 5e3, gap = "0.5rem", limit = 3, peek = "1rem", position = "bottom-right", style, ...rest } = Astro.props;
	const viewportStyle = [
		`--gap: ${gap}`,
		`--peek: ${peek}`,
		style
	].filter(Boolean).join("; ");
	return renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} data-sw-toast-viewport${addAttribute(position, "data-position")}${addAttribute(limit, "data-limit")}${addAttribute(duration, "data-duration")} role="region" aria-live="polite" aria-atomic="false" aria-relevant="additions text" aria-label="Notifications" tabindex="-1"${addAttribute(viewportStyle, "style")}>${renderSlot($$result, $$slots["default"])}</div>${renderScript($$result, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/toast/ToastViewport.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/toast/ToastViewport.astro", void 0);
// node_modules/@starwind-ui/astro/src/toast/index.ts
/**
* Generated by scripts/portable-runtime/generate-astro-wrappers.ts.
* Do not edit by hand; update the contract/template instead.
*/
var Toast = {
	Viewport: $$ToastViewport,
	Template: $$ToastTemplate,
	Root: $$ToastRoot,
	Content: $$ToastContent,
	Title: $$ToastTitle,
	TitleText: $$ToastTitleText,
	Description: $$ToastDescription,
	Action: $$ToastAction,
	Close: $$ToastClose
};
// src/components/starwind/toast/variants.ts
var toastAction = tv({ base: ["border-input bg-background hover:bg-accent hover:text-accent-foreground focus-visible:ring-outline/50 mt-2 inline-flex h-8 w-fit items-center justify-center rounded-md border px-3 text-xs font-medium transition-colors outline-none focus-visible:ring-2", "disabled:pointer-events-none disabled:opacity-50"] });
var toastClose = tv({ base: "text-muted-foreground hover:text-foreground absolute top-2 right-2 rounded-md p-1 opacity-70 transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:outline-none" });
var toastContent = tv({ base: "grid gap-1 transition-opacity duration-200 data-behind:opacity-0 data-expanded:opacity-100" });
var toastDescription = tv({ base: "text-muted-foreground text-sm" });
var toastItem = tv({
	base: "bg-popover text-popover-foreground pointer-events-auto absolute inset-x-0 bottom-0 flex w-full origin-bottom flex-col gap-1 overflow-hidden rounded-lg border bg-clip-padding p-4 pr-10 shadow-lg transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] data-limited:pointer-events-none data-limited:opacity-0",
	variants: { variant: {
		default: "border-border",
		success: "border-success/80",
		error: "border-error/80",
		warning: "border-warning/80",
		info: "border-info/80"
	} },
	defaultVariants: { variant: "default" }
});
var toastTitle = tv({
	base: "flex items-center gap-1 text-sm font-semibold [&_svg]:size-4",
	variants: { variant: {
		default: "",
		success: "[&_svg]:text-success",
		error: "[&_svg]:text-error",
		warning: "[&_svg]:text-warning",
		info: "[&_svg]:text-info",
		loading: "[&_svg]:text-muted-foreground"
	} },
	defaultVariants: { variant: "default" }
});
var toastViewport = tv({ base: [
	"fixed z-50 flex w-80 outline-none",
	"data-[position=bottom-center]:bottom-4 data-[position=bottom-center]:left-1/2 data-[position=bottom-center]:-translate-x-1/2",
	"data-[position=bottom-left]:bottom-4 data-[position=bottom-left]:left-4",
	"data-[position=bottom-right]:right-4 data-[position=bottom-right]:bottom-4",
	"data-[position=top-center]:top-4 data-[position=top-center]:left-1/2 data-[position=top-center]:-translate-x-1/2",
	"data-[position=top-left]:top-4 data-[position=top-left]:left-4",
	"data-[position=top-right]:top-4 data-[position=top-right]:right-4"
] });
// src/components/starwind/toast/ToastAction.astro
createAstro("https://astro.build");
// node_modules/astro/dist/assets/runtime.js
function createSvgComponent({ meta, attributes, children, styles }) {
	const hasStyles = styles.length > 0;
	const Component = createComponent({
		async factory(result, props) {
			const normalizedProps = normalizeProps(attributes, props);
			if (hasStyles && result.cspDestination) for (const style of styles) {
				const hash = await generateCspDigest(style, result.cspAlgorithm);
				result._metadata.extraStyleHashes.push(hash);
			}
			return renderTemplate`<svg${spreadAttributes(normalizedProps)}>${unescapeHTML(children)}</svg>`;
		},
		propagation: hasStyles ? "self" : "none"
	});
	Object.defineProperty(Component, "toJSON", {
		value: () => meta,
		enumerable: false
	});
	return Object.assign(Component, meta);
}
/**
* Some attributes required for `image/svg+xml` are irrelevant when inlined in a `text/html` document. We can save a few bytes by dropping them.
*/
var ATTRS_TO_DROP = [
	"xmlns",
	"xmlns:xlink",
	"version"
];
var DEFAULT_ATTRS = {};
function dropAttributes(attributes) {
	for (const attr of ATTRS_TO_DROP) delete attributes[attr];
	return attributes;
}
function normalizeProps(attributes, props) {
	return dropAttributes({
		...DEFAULT_ATTRS,
		...attributes,
		...props
	});
}
// node_modules/@tabler/icons/icons/outline/x.svg
var x_default = createSvgComponent({
	"meta": {
		"src": "/_astro/x.BnhsY5gM.svg",
		"width": 24,
		"height": 24,
		"format": "svg"
	},
	"attributes": {
		"width": "24",
		"height": "24",
		"viewBox": "0 0 24 24",
		"fill": "none",
		"stroke": "currentColor",
		"stroke-width": "2",
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
		"class": "icon icon-tabler icons-tabler-outline icon-tabler-x"
	},
	"children": "\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M18 6l-12 12\" />\n  <path d=\"M6 6l12 12\" />\n",
	"styles": []
});
// src/components/starwind/toast/ToastClose.astro
createAstro("https://astro.build");
// src/components/starwind/toast/ToastContent.astro
createAstro("https://astro.build");
// src/components/starwind/toast/ToastDescription.astro
createAstro("https://astro.build");
// node_modules/@tabler/icons/icons/outline/alert-triangle.svg
var alert_triangle_default = createSvgComponent({
	"meta": {
		"src": "/_astro/alert-triangle.DL2fniGH.svg",
		"width": 24,
		"height": 24,
		"format": "svg"
	},
	"attributes": {
		"width": "24",
		"height": "24",
		"viewBox": "0 0 24 24",
		"fill": "none",
		"stroke": "currentColor",
		"stroke-width": "2",
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
		"class": "icon icon-tabler icons-tabler-outline icon-tabler-alert-triangle"
	},
	"children": "\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M12 9v4\" />\n  <path d=\"M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0\" />\n  <path d=\"M12 16h.01\" />\n",
	"styles": []
});
// node_modules/@tabler/icons/icons/outline/circle-check.svg
var circle_check_default = createSvgComponent({
	"meta": {
		"src": "/_astro/circle-check.DSN_0Rao.svg",
		"width": 24,
		"height": 24,
		"format": "svg"
	},
	"attributes": {
		"width": "24",
		"height": "24",
		"viewBox": "0 0 24 24",
		"fill": "none",
		"stroke": "currentColor",
		"stroke-width": "2",
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
		"class": "icon icon-tabler icons-tabler-outline icon-tabler-circle-check"
	},
	"children": "\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\" />\n  <path d=\"M9 12l2 2l4 -4\" />\n",
	"styles": []
});
// node_modules/@tabler/icons/icons/outline/circle-x.svg
var circle_x_default = createSvgComponent({
	"meta": {
		"src": "/_astro/circle-x.CK4U9E1a.svg",
		"width": 24,
		"height": 24,
		"format": "svg"
	},
	"attributes": {
		"width": "24",
		"height": "24",
		"viewBox": "0 0 24 24",
		"fill": "none",
		"stroke": "currentColor",
		"stroke-width": "2",
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
		"class": "icon icon-tabler icons-tabler-outline icon-tabler-circle-x"
	},
	"children": "\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0\" />\n  <path d=\"M10 10l4 4m0 -4l-4 4\" />\n",
	"styles": []
});
// node_modules/@tabler/icons/icons/outline/info-circle.svg
var info_circle_default = createSvgComponent({
	"meta": {
		"src": "/_astro/info-circle.BjqQZGQA.svg",
		"width": 24,
		"height": 24,
		"format": "svg"
	},
	"attributes": {
		"width": "24",
		"height": "24",
		"viewBox": "0 0 24 24",
		"fill": "none",
		"stroke": "currentColor",
		"stroke-width": "2",
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
		"class": "icon icon-tabler icons-tabler-outline icon-tabler-info-circle"
	},
	"children": "\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0\" />\n  <path d=\"M12 9h.01\" />\n  <path d=\"M11 12h1v4h1\" />\n",
	"styles": []
});
// node_modules/@tabler/icons/icons/outline/loader-2.svg
var loader_2_default = createSvgComponent({
	"meta": {
		"src": "/_astro/loader-2.BdMRFbTK.svg",
		"width": 24,
		"height": 24,
		"format": "svg"
	},
	"attributes": {
		"width": "24",
		"height": "24",
		"viewBox": "0 0 24 24",
		"fill": "none",
		"stroke": "currentColor",
		"stroke-width": "2",
		"stroke-linecap": "round",
		"stroke-linejoin": "round",
		"class": "icon icon-tabler icons-tabler-outline icon-tabler-loader-2"
	},
	"children": "\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M12 3a9 9 0 1 0 9 9\" />\n",
	"styles": []
});
// src/components/starwind/toast/Toaster.astro
createAstro("https://astro.build");
var $$Toaster = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Toaster;
	const { class: className, duration = 5e3, gap = "0.5rem", limit = 3, peek = "1rem", position = "bottom-right", style, ...rest } = Astro.props;
	const viewportStyle = [
		`--gap: ${gap}`,
		`--peek: ${peek}`,
		style
	].filter(Boolean).join("; ");
	return renderTemplate`${renderComponent($$result, "ToastPrimitive.Viewport", Toast.Viewport, {
		"class": toastViewport({ class: className }),
		"duration": duration,
		"limit": limit,
		"position": position,
		"style": viewportStyle,
		...rest,
		"data-slot": "toast-viewport"
	}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"], renderTemplate`${renderComponent($$result, "ToastPrimitive.Template", Toast.Template, { "variant": "default" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ToastPrimitive.Root", Toast.Root, {
		"class": toastItem({ variant: "default" }),
		"variant": "default",
		"data-slot": "toast"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ToastPrimitive.Content", Toast.Content, {
		"class": toastContent(),
		"data-slot": "toast-content"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ToastPrimitive.Title", Toast.Title, {
		"class": toastTitle({ variant: "default" }),
		"data-slot": "toast-title"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ToastPrimitive.TitleText", Toast.TitleText, { "data-slot": "toast-title-text" }, { "default": ($$result) => renderTemplate`Title` })}` })}${renderComponent($$result, "ToastPrimitive.Description", Toast.Description, {
		"class": toastDescription(),
		"data-slot": "toast-description"
	}, { "default": ($$result) => renderTemplate`
            Description
          ` })}${renderComponent($$result, "ToastPrimitive.Action", Toast.Action, {
		"class": toastAction(),
		"data-slot": "toast-action"
	}, { "default": ($$result) => renderTemplate`
            Action
          ` })}` })}${renderComponent($$result, "ToastPrimitive.Close", Toast.Close, {
		"class": toastClose(),
		"data-slot": "toast-close"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "X", x_default, { "class": "size-4" })}` })}` })}` })}${renderComponent($$result, "ToastPrimitive.Template", Toast.Template, { "variant": "success" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ToastPrimitive.Root", Toast.Root, {
		"class": toastItem({ variant: "success" }),
		"variant": "success",
		"data-slot": "toast"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ToastPrimitive.Content", Toast.Content, {
		"class": toastContent(),
		"data-slot": "toast-content"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ToastPrimitive.Title", Toast.Title, {
		"class": toastTitle({ variant: "success" }),
		"data-slot": "toast-title"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CircleCheck", circle_check_default, {})}${renderComponent($$result, "ToastPrimitive.TitleText", Toast.TitleText, { "data-slot": "toast-title-text" }, { "default": ($$result) => renderTemplate`Title` })}` })}${renderComponent($$result, "ToastPrimitive.Description", Toast.Description, {
		"class": toastDescription(),
		"data-slot": "toast-description"
	}, { "default": ($$result) => renderTemplate`
            Description
          ` })}${renderComponent($$result, "ToastPrimitive.Action", Toast.Action, {
		"class": toastAction(),
		"data-slot": "toast-action"
	}, { "default": ($$result) => renderTemplate`
            Action
          ` })}` })}${renderComponent($$result, "ToastPrimitive.Close", Toast.Close, {
		"class": toastClose(),
		"data-slot": "toast-close"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "X", x_default, { "class": "size-4" })}` })}` })}` })}${renderComponent($$result, "ToastPrimitive.Template", Toast.Template, { "variant": "error" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ToastPrimitive.Root", Toast.Root, {
		"class": toastItem({ variant: "error" }),
		"variant": "error",
		"data-slot": "toast"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ToastPrimitive.Content", Toast.Content, {
		"class": toastContent(),
		"data-slot": "toast-content"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ToastPrimitive.Title", Toast.Title, {
		"class": toastTitle({ variant: "error" }),
		"data-slot": "toast-title"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "CircleX", circle_x_default, {})}${renderComponent($$result, "ToastPrimitive.TitleText", Toast.TitleText, { "data-slot": "toast-title-text" }, { "default": ($$result) => renderTemplate`Title` })}` })}${renderComponent($$result, "ToastPrimitive.Description", Toast.Description, {
		"class": toastDescription(),
		"data-slot": "toast-description"
	}, { "default": ($$result) => renderTemplate`
            Description
          ` })}${renderComponent($$result, "ToastPrimitive.Action", Toast.Action, {
		"class": toastAction(),
		"data-slot": "toast-action"
	}, { "default": ($$result) => renderTemplate`
            Action
          ` })}` })}${renderComponent($$result, "ToastPrimitive.Close", Toast.Close, {
		"class": toastClose(),
		"data-slot": "toast-close"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "X", x_default, { "class": "size-4" })}` })}` })}` })}${renderComponent($$result, "ToastPrimitive.Template", Toast.Template, { "variant": "warning" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ToastPrimitive.Root", Toast.Root, {
		"class": toastItem({ variant: "warning" }),
		"variant": "warning",
		"data-slot": "toast"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ToastPrimitive.Content", Toast.Content, {
		"class": toastContent(),
		"data-slot": "toast-content"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ToastPrimitive.Title", Toast.Title, {
		"class": toastTitle({ variant: "warning" }),
		"data-slot": "toast-title"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "AlertTriangle", alert_triangle_default, {})}${renderComponent($$result, "ToastPrimitive.TitleText", Toast.TitleText, { "data-slot": "toast-title-text" }, { "default": ($$result) => renderTemplate`Title` })}` })}${renderComponent($$result, "ToastPrimitive.Description", Toast.Description, {
		"class": toastDescription(),
		"data-slot": "toast-description"
	}, { "default": ($$result) => renderTemplate`
            Description
          ` })}${renderComponent($$result, "ToastPrimitive.Action", Toast.Action, {
		"class": toastAction(),
		"data-slot": "toast-action"
	}, { "default": ($$result) => renderTemplate`
            Action
          ` })}` })}${renderComponent($$result, "ToastPrimitive.Close", Toast.Close, {
		"class": toastClose(),
		"data-slot": "toast-close"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "X", x_default, { "class": "size-4" })}` })}` })}` })}${renderComponent($$result, "ToastPrimitive.Template", Toast.Template, { "variant": "info" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ToastPrimitive.Root", Toast.Root, {
		"class": toastItem({ variant: "info" }),
		"variant": "info",
		"data-slot": "toast"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ToastPrimitive.Content", Toast.Content, {
		"class": toastContent(),
		"data-slot": "toast-content"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ToastPrimitive.Title", Toast.Title, {
		"class": toastTitle({ variant: "info" }),
		"data-slot": "toast-title"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "InfoCircle", info_circle_default, {})}${renderComponent($$result, "ToastPrimitive.TitleText", Toast.TitleText, { "data-slot": "toast-title-text" }, { "default": ($$result) => renderTemplate`Title` })}` })}${renderComponent($$result, "ToastPrimitive.Description", Toast.Description, {
		"class": toastDescription(),
		"data-slot": "toast-description"
	}, { "default": ($$result) => renderTemplate`
            Description
          ` })}${renderComponent($$result, "ToastPrimitive.Action", Toast.Action, {
		"class": toastAction(),
		"data-slot": "toast-action"
	}, { "default": ($$result) => renderTemplate`
            Action
          ` })}` })}${renderComponent($$result, "ToastPrimitive.Close", Toast.Close, {
		"class": toastClose(),
		"data-slot": "toast-close"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "X", x_default, { "class": "size-4" })}` })}` })}` })}${renderComponent($$result, "ToastPrimitive.Template", Toast.Template, { "variant": "loading" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ToastPrimitive.Root", Toast.Root, {
		"class": toastItem({ variant: "default" }),
		"variant": "default",
		"data-slot": "toast"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ToastPrimitive.Content", Toast.Content, {
		"class": toastContent(),
		"data-slot": "toast-content"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ToastPrimitive.Title", Toast.Title, {
		"class": toastTitle({ variant: "loading" }),
		"data-slot": "toast-title"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Loader2", loader_2_default, { "class": "animate-spin" })}${renderComponent($$result, "ToastPrimitive.TitleText", Toast.TitleText, { "data-slot": "toast-title-text" }, { "default": ($$result) => renderTemplate`Title` })}` })}${renderComponent($$result, "ToastPrimitive.Description", Toast.Description, {
		"class": toastDescription(),
		"data-slot": "toast-description"
	}, { "default": ($$result) => renderTemplate`
            Description
          ` })}${renderComponent($$result, "ToastPrimitive.Action", Toast.Action, {
		"class": toastAction(),
		"data-slot": "toast-action"
	}, { "default": ($$result) => renderTemplate`
            Action
          ` })}` })}${renderComponent($$result, "ToastPrimitive.Close", Toast.Close, {
		"class": toastClose(),
		"data-slot": "toast-close"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "X", x_default, { "class": "size-4" })}` })}` })}` })}`)}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/starwind/toast/Toaster.astro", void 0);
// src/components/starwind/toast/ToastItem.astro
createAstro("https://astro.build");
// src/components/starwind/toast/ToastTemplate.astro
createAstro("https://astro.build");
// src/components/starwind/toast/ToastTitle.astro
createAstro("https://astro.build");
// src/layouts/Layout.astro
createAstro("https://astro.build");
var $$Layout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Layout;
	const { title } = Astro.props;
	const isUserAuthenticated = !!Astro.locals.user;
	return renderTemplate`<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="icon" href="/favicon.ico"><link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap" rel="stylesheet"><script src="https://kit.fontawesome.com/e05f21b32e.js" crossorigin="anonymous"><\/script><meta name="generator"${addAttribute(Astro.generator, "content")}><title>${title ?? "Inventory App"}</title>${renderHead($$result)}</head><body class="min-h-screen">${isUserAuthenticated ? renderTemplate`${renderComponent($$result, "MenuDialog", $$MenuDialog, {})}` : ""}<main class="mx-auto flex min-h-screen w-full flex-col gap-6 px-8 py-10 md:px-14">${renderSlot($$result, $$slots["head"])}${renderSlot($$result, $$slots["body"])}${renderSlot($$result, $$slots["default"])}</main>${renderSlot($$result, $$slots["outside-main"])}${renderComponent($$result, "Toaster", $$Toaster, {
		"class": "fixed z-[999999999]",
		"position": "bottom-right"
	})}</body></html>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/layouts/Layout.astro", void 0);
export { $$Paragraph as a, $$DialogTrigger as c, $$Dialog as d, $$DialogTitle as f, createComponent as h, createSvgComponent as i, $$DialogContent as l, renderScript as m, loader_2_default as n, $$DialogCloseXButton as o, $$Heading as p, x_default as r, $$Button as s, $$Layout as t, $$DialogClose as u };
