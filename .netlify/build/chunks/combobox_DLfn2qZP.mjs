import { m as maybeRenderHead, o as renderComponent, p as renderTemplate, t as spreadAttributes, u as renderSlot, y as addAttribute } from "./server_C5rgh8w6.mjs";
import { t as createAstro } from "./compiler_DZMPmd6V.mjs";
import { h as createComponent, i as createSvgComponent, m as renderScript, r as x_default, s as $$Button } from "./Layout_ztpL6R28.mjs";
import "./input_B66B2h1s.mjs";
import { tv } from "tailwind-variants";
// node_modules/@starwind-ui/astro/src/combobox/ComboboxClear.astro
createAstro("https://astro.build");
var $$ComboboxClear = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxClear;
	const { asChild = false, ...rest } = Astro.props;
	return renderTemplate`${asChild ? renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} data-sw-combobox-clear data-as-child>${renderSlot($$result, $$slots["default"])}</div>` : renderTemplate`<button${spreadAttributes(rest)} type="button" data-sw-combobox-clear>${renderSlot($$result, $$slots["default"])}</button>`}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/combobox/ComboboxClear.astro", void 0);
// node_modules/@starwind-ui/astro/src/combobox/ComboboxEmpty.astro
createAstro("https://astro.build");
var $$ComboboxEmpty$1 = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxEmpty$1;
	const { ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} data-sw-combobox-empty hidden>${renderSlot($$result, $$slots["default"])}</div>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/combobox/ComboboxEmpty.astro", void 0);
// node_modules/@starwind-ui/astro/src/combobox/ComboboxGroup.astro
createAstro("https://astro.build");
var $$ComboboxGroup$1 = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxGroup$1;
	const { ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} data-sw-combobox-group role="group">${renderSlot($$result, $$slots["default"])}</div>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/combobox/ComboboxGroup.astro", void 0);
// node_modules/@starwind-ui/astro/src/combobox/ComboboxGroupLabel.astro
createAstro("https://astro.build");
var $$ComboboxGroupLabel$1 = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxGroupLabel$1;
	const { ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} data-sw-combobox-group-label>${renderSlot($$result, $$slots["default"])}</div>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/combobox/ComboboxGroupLabel.astro", void 0);
// node_modules/@starwind-ui/astro/src/combobox/ComboboxIcon.astro
createAstro("https://astro.build");
var $$ComboboxIcon = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxIcon;
	const { ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<span${spreadAttributes(rest)} data-sw-combobox-icon aria-hidden="true">${renderSlot($$result, $$slots["default"])}</span>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/combobox/ComboboxIcon.astro", void 0);
// node_modules/@starwind-ui/astro/src/combobox/ComboboxInput.astro
createAstro("https://astro.build");
var $$ComboboxInput$1 = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxInput$1;
	const { defaultValue, "aria-controls": ariaControls, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<input${spreadAttributes(rest)} data-sw-combobox-input role="combobox" aria-autocomplete="list"${addAttribute(ariaControls, "aria-controls")} aria-expanded="false" autocomplete="off"${addAttribute(defaultValue, "value")}>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/combobox/ComboboxInput.astro", void 0);
// node_modules/@starwind-ui/astro/src/combobox/ComboboxInputGroup.astro
createAstro("https://astro.build");
var $$ComboboxInputGroup = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxInputGroup;
	const { ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} data-sw-combobox-input-group>${renderSlot($$result, $$slots["default"])}</div>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/combobox/ComboboxInputGroup.astro", void 0);
// node_modules/@starwind-ui/astro/src/combobox/ComboboxItem.astro
createAstro("https://astro.build");
var $$ComboboxItem$1 = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxItem$1;
	const { disabled = false, value, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} data-sw-combobox-item${addAttribute(value, "data-value")} role="option" aria-selected="false"${addAttribute(disabled ? "true" : void 0, "aria-disabled")}${addAttribute(disabled ? "" : void 0, "data-disabled")} tabindex="-1">${renderSlot($$result, $$slots["default"])}</div>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/combobox/ComboboxItem.astro", void 0);
// node_modules/@starwind-ui/astro/src/combobox/ComboboxItemIndicator.astro
createAstro("https://astro.build");
var $$ComboboxItemIndicator = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxItemIndicator;
	const { ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<span${spreadAttributes(rest)} data-sw-combobox-item-indicator aria-hidden="true" data-state="unchecked" data-hidden hidden>${renderSlot($$result, $$slots["default"])}</span>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/combobox/ComboboxItemIndicator.astro", void 0);
// node_modules/@starwind-ui/astro/src/combobox/ComboboxItemText.astro
createAstro("https://astro.build");
var $$ComboboxItemText = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxItemText;
	const { ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<span${spreadAttributes(rest)} data-sw-combobox-item-text>${renderSlot($$result, $$slots["default"])}</span>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/combobox/ComboboxItemText.astro", void 0);
// node_modules/@starwind-ui/astro/src/combobox/ComboboxLabel.astro
createAstro("https://astro.build");
var $$ComboboxLabel = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxLabel;
	const { ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} data-sw-combobox-label>${renderSlot($$result, $$slots["default"])}</div>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/combobox/ComboboxLabel.astro", void 0);
// node_modules/@starwind-ui/astro/src/combobox/ComboboxList.astro
createAstro("https://astro.build");
var $$ComboboxList = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxList;
	const { ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} data-sw-combobox-list>${renderSlot($$result, $$slots["default"])}</div>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/combobox/ComboboxList.astro", void 0);
// node_modules/@starwind-ui/astro/src/combobox/ComboboxPopup.astro
createAstro("https://astro.build");
var $$ComboboxPopup = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxPopup;
	const { align = "start", alignOffset = 0, avoidCollisions = true, side = "bottom", sideOffset = 6, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} data-sw-combobox-popup role="listbox" tabindex="-1" data-state="closed"${addAttribute(side, "data-side")}${addAttribute(align, "data-align")}${addAttribute(sideOffset, "data-side-offset")}${addAttribute(alignOffset, "data-align-offset")}${addAttribute(avoidCollisions ? "true" : "false", "data-avoid-collisions")} hidden>${renderSlot($$result, $$slots["default"])}</div>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/combobox/ComboboxPopup.astro", void 0);
// node_modules/@starwind-ui/astro/src/combobox/ComboboxPortal.astro
createAstro("https://astro.build");
var $$ComboboxPortal = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxPortal;
	const { container, disabled = false, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} data-sw-combobox-portal${addAttribute(container, "data-container")}${addAttribute(disabled ? "" : void 0, "data-disabled")} data-sw-portal-placement="runtime" data-placement="pending">${renderSlot($$result, $$slots["default"])}</div>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/combobox/ComboboxPortal.astro", void 0);
// node_modules/@starwind-ui/astro/src/combobox/ComboboxPositioner.astro
createAstro("https://astro.build");
var $$ComboboxPositioner = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxPositioner;
	const { align = "start", alignOffset = 0, avoidCollisions = true, side = "bottom", sideOffset = 6, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} data-sw-combobox-positioner data-state="closed"${addAttribute(side, "data-side")}${addAttribute(align, "data-align")}${addAttribute(sideOffset, "data-side-offset")}${addAttribute(alignOffset, "data-align-offset")}${addAttribute(avoidCollisions ? "true" : "false", "data-avoid-collisions")}>${renderSlot($$result, $$slots["default"])}</div>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/combobox/ComboboxPositioner.astro", void 0);
// node_modules/@starwind-ui/astro/src/combobox/ComboboxRoot.astro
createAstro("https://astro.build");
var $$ComboboxRoot = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxRoot;
	const { autoComplete, defaultInputValue, defaultOpen = false, defaultValue, disabled = false, filterMode = "contains", form, highlightItemOnHover = true, locale, modal = false, name, readOnly = false, required = false, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} data-sw-combobox${addAttribute(autoComplete, "data-autocomplete")}${addAttribute(defaultInputValue, "data-default-input-value")}${addAttribute(defaultOpen ? "true" : void 0, "data-default-open")}${addAttribute(defaultValue ?? void 0, "data-default-value")}${addAttribute(disabled ? "" : void 0, "data-disabled")}${addAttribute(filterMode, "data-filter-mode")}${addAttribute(form, "data-form")}${addAttribute(highlightItemOnHover ? "true" : "false", "data-highlight-item-on-hover")}${addAttribute(locale, "data-locale")}${addAttribute(modal ? "true" : "false", "data-modal")}${addAttribute(name, "data-name")}${addAttribute(readOnly ? "" : void 0, "data-readonly")}${addAttribute(required ? "" : void 0, "data-required")}${addAttribute(defaultOpen ? "open" : "closed", "data-state")}><input data-sw-combobox-hidden-input${addAttribute(required ? void 0 : "hidden", "type")} style="position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0"${addAttribute(form, "form")}${addAttribute(name, "name")}${addAttribute(defaultValue ?? "", "value")} aria-hidden="true" tabindex="-1">${renderSlot($$result, $$slots["default"])}</div>${renderScript($$result, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/combobox/ComboboxRoot.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/combobox/ComboboxRoot.astro", void 0);
// node_modules/@starwind-ui/astro/src/combobox/ComboboxSeparator.astro
createAstro("https://astro.build");
var $$ComboboxSeparator$1 = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxSeparator$1;
	const { ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} data-sw-combobox-separator role="separator" aria-orientation="horizontal"></div>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/combobox/ComboboxSeparator.astro", void 0);
// node_modules/@starwind-ui/astro/src/combobox/ComboboxTrigger.astro
createAstro("https://astro.build");
var $$ComboboxTrigger = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxTrigger;
	const { asChild = false, ...rest } = Astro.props;
	return renderTemplate`${asChild ? renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} data-sw-combobox-trigger data-as-child aria-haspopup="listbox" aria-expanded="false" data-state="closed">${renderSlot($$result, $$slots["default"])}</div>` : renderTemplate`<button${spreadAttributes(rest)} type="button" data-sw-combobox-trigger aria-haspopup="listbox" aria-expanded="false" data-state="closed">${renderSlot($$result, $$slots["default"])}</button>`}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/combobox/ComboboxTrigger.astro", void 0);
// node_modules/@starwind-ui/astro/src/combobox/ComboboxValue.astro
createAstro("https://astro.build");
var $$ComboboxValue = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxValue;
	const { placeholder, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<span${spreadAttributes(rest)} data-sw-combobox-value${addAttribute(placeholder, "data-placeholder")}>${renderSlot($$result, $$slots["default"])}</span>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/node_modules/@starwind-ui/astro/src/combobox/ComboboxValue.astro", void 0);
// node_modules/@starwind-ui/astro/src/combobox/index.ts
/**
* Generated by scripts/portable-runtime/generate-astro-wrappers.ts.
* Do not edit by hand; update the contract/template instead.
*/
var Combobox = {
	Root: $$ComboboxRoot,
	Label: $$ComboboxLabel,
	InputGroup: $$ComboboxInputGroup,
	Input: $$ComboboxInput$1,
	Trigger: $$ComboboxTrigger,
	Icon: $$ComboboxIcon,
	Clear: $$ComboboxClear,
	Value: $$ComboboxValue,
	Portal: $$ComboboxPortal,
	Positioner: $$ComboboxPositioner,
	Popup: $$ComboboxPopup,
	Empty: $$ComboboxEmpty$1,
	List: $$ComboboxList,
	Group: $$ComboboxGroup$1,
	GroupLabel: $$ComboboxGroupLabel$1,
	Item: $$ComboboxItem$1,
	ItemText: $$ComboboxItemText,
	ItemIndicator: $$ComboboxItemIndicator,
	Separator: $$ComboboxSeparator$1
};
// src/components/starwind/combobox/variants.ts
var combobox = tv({ base: "relative" });
tv({
	base: [
		"text-muted-foreground hover:text-foreground inline-flex shrink-0 items-center justify-center rounded-sm transition-colors outline-none",
		"focus-visible:ring-outline/50 focus-visible:ring-2",
		"disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50",
		"[&>svg]:size-4 [&>svg]:shrink-0"
	],
	variants: { variant: { user_filter_select: ["font-(--primary-font) border-0 border-b-2 border-b-(--tertiary-color)", "focus-visible:border-b-2 focus-visible:border-b-(--tertiary-color) focus-visible:ring-0"] } }
});
var comboboxContent = tv({
	base: [
		"bg-popover text-popover-foreground z-[9999] min-w-[8rem] overflow-hidden rounded-md border shadow-md",
		"data-[state=open]:animate-in fade-in zoom-in-95 outline-none",
		"data-[state=closed]:animate-out data-[state=closed]:fill-mode-forwards fade-out zoom-out-95",
		"data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2",
		"data-[side=right]:slide-in-from-left-2 data-[side=left]:slide-in-from-right-2",
		"origin-(--transform-origin) pointer-events-auto fixed isolate w-(--anchor-width) will-change-transform"
	],
	variants: { size: {
		sm: "text-sm [&_[data-slot=combobox-group-label]]:text-xs",
		md: "text-base [&_[data-slot=combobox-group-label]]:text-sm",
		lg: "text-lg [&_[data-slot=combobox-group-label]]:text-base"
	} },
	defaultVariants: { size: "md" }
});
var comboboxEmpty = tv({ base: "text-muted-foreground px-3 py-6 text-center text-sm" });
var comboboxGroup = tv({ base: "" });
var comboboxGroupLabel = tv({ base: "text-muted-foreground px-2 py-1.5 font-medium" });
var comboboxInput = tv({
	base: [
		"placeholder:text-muted-foreground text-foreground flex h-full min-w-0 flex-1 appearance-none rounded-none border-0 bg-transparent py-1 pr-1 pl-3 shadow-none outline-none ring-0",
		"focus-visible:ring-0 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50",
		"data-error-visible:text-error data-error-visible:ring-0"
	],
	variants: { variant: { user_filter_select: "font-(--primary-font) border-0" } }
});
var comboboxInputGroup = tv({
	base: [
		"w-auto transition-[color,box-shadow] focus-within:border-outline focus-within:ring-outline/50 focus-within:transition-none focus-within:ring-3",
		"has-[[data-slot=combobox-input][data-error-visible]]:border-error has-[[data-slot=combobox-input][data-error-visible]]:ring-error/40",
		"[&>[data-align=inline-end]:has(>div>button)]:mr-[-0.3rem]"
	],
	variants: {
		size: {
			sm: "h-9 text-sm [&_[data-slot=combobox-input]]:text-sm",
			md: "h-11 text-base [&_[data-slot=combobox-input]]:text-base",
			lg: "h-12 text-lg [&_[data-slot=combobox-input]]:text-lg"
		},
		variant: { user_filter_select: "border-0 border-b-2 border-b-(--tertiary-color) rounded-none focus-within:border-b-2 focus-within:border-b-(--secondary-color) focus-within:ring-0 focus:border-b-(--secondary-color)" }
	},
	defaultVariants: { size: "md" }
});
var comboboxItem = tv({
	base: [
		"data-highlighted:bg-accent data-highlighted:text-accent-foreground focus:bg-accent focus:text-accent-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 outline-none select-none",
		"data-disabled:pointer-events-none data-disabled:opacity-50",
		"group/combobox-item [&>svg]:size-4 [&>svg]:shrink-0"
	],
	variants: {
		inset: { true: "pl-8" },
		disabled: { true: "pointer-events-none opacity-50" }
	},
	defaultVariants: {
		inset: false,
		disabled: false
	}
});
var comboboxItemIndicator = tv({ base: [
	"pointer-events-none absolute right-2 flex size-4 items-center justify-center opacity-0 transition-opacity",
	"data-[state=checked]:opacity-100 data-visible:opacity-100 data-hidden:opacity-0",
	"[&>svg]:size-4 [&>svg]:shrink-0"
] });
var comboboxItemText = tv({ base: "flex flex-1 shrink-0 gap-2 whitespace-nowrap" });
tv({ base: "text-foreground text-sm font-medium" });
var comboboxList = tv({ base: "max-h-96 overflow-x-hidden overflow-y-auto p-1" });
var comboboxSeparator = tv({ base: "bg-border -mx-1 my-1 h-px" });
tv({ base: [
	"text-muted-foreground transition-[color,box-shadow] outline-none",
	"focus-visible:ring-outline/50 focus-visible:transition-none focus-visible:ring-2",
	"disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50",
	"[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0"
] });
tv({ base: "text-muted-foreground text-sm" });
// src/components/starwind/combobox/Combobox.astro
createAstro("https://astro.build");
var $$Combobox = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Combobox;
	const { autoComplete, defaultInputValue, defaultOpen = false, defaultValue, disabled = false, filterMode = "contains", form, highlightItemOnHover = true, locale, modal = false, name, readOnly = false, required = false, class: className, ...rest } = Astro.props;
	return renderTemplate`${renderComponent($$result, "ComboboxPrimitive.Root", Combobox.Root, {
		"class": combobox({ class: className }),
		"autoComplete": autoComplete,
		"defaultInputValue": defaultInputValue,
		"defaultOpen": defaultOpen,
		"defaultValue": defaultValue,
		"disabled": disabled,
		"filterMode": filterMode,
		"form": form,
		"highlightItemOnHover": highlightItemOnHover,
		"locale": locale,
		"modal": modal,
		"name": name,
		"readOnly": readOnly,
		"required": required,
		...rest,
		"data-slot": "combobox"
	}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/starwind/combobox/Combobox.astro", void 0);
// src/components/starwind/input-group/variants.ts
var inputGroup = tv({ base: [
	"border-input dark:bg-input/30 group/input-group relative flex h-11 w-full min-w-0 items-center rounded-lg border transition-[color,box-shadow] outline-none focus-within:transition-none",
	"has-[[data-slot=input-group-control]:focus-visible]:border-outline has-[[data-slot=input-group-control]:focus-visible]:ring-outline/50 has-[[data-slot=input-group-control]:focus-visible]:ring-3",
	"has-[[data-slot][data-error-visible]]:border-error has-[[data-slot][data-error-visible]]:ring-error/40 has-[[data-slot][data-error-visible]]:ring-3",
	"has-disabled:bg-input/50 has-disabled:opacity-50",
	"has-[>textarea]:h-auto",
	"has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col",
	"has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col",
	"has-[>[data-align=block-end]]:[&>[data-slot=input-group-control]]:pt-3",
	"has-[>[data-align=block-start]]:[&>[data-slot=input-group-control]]:pb-3",
	"has-[>[data-align=inline-end]]:[&>[data-slot=input-group-control]]:pr-1.5",
	"has-[>[data-align=inline-start]]:[&>[data-slot=input-group-control]]:pl-1.5"
] });
var inputGroupAddon = tv({
	base: ["text-muted-foreground flex cursor-text items-center justify-center gap-2 text-sm font-medium select-none", "group-data-[disabled=true]/input-group:opacity-50 [&>kbd]:rounded-xs [&>svg:not([class*='size-'])]:size-4"],
	variants: { align: {
		"inline-start": "order-first pl-2.5 has-[>button]:ml-[-0.3rem]",
		"inline-end": "order-last pr-2.5 has-[>button]:mr-[-0.3rem]",
		"block-start": "order-first w-full justify-start px-3 pt-2 group-has-[>input]/input-group:pt-2.5 [.border-b]:pb-2.5",
		"block-end": "order-last w-full justify-start px-3 pb-2 group-has-[>input]/input-group:pb-2.5 [.border-t]:pt-2.5"
	} },
	defaultVariants: { align: "inline-start" }
});
var inputGroupButton = tv({
	base: "gap-2 rounded-sm shadow-none",
	variants: { size: {
		sm: "h-8 px-2",
		"icon-sm": "size-8 p-0 has-[>svg]:p-0"
	} },
	defaultVariants: { size: "sm" }
});
tv({ base: "h-full flex-1 rounded-none border-0 shadow-none ring-0 outline-none focus-visible:ring-0 disabled:bg-transparent aria-invalid:ring-0 dark:bg-transparent dark:disabled:bg-transparent" });
tv({ base: ["text-muted-foreground flex items-center gap-2 text-sm [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4.5"] });
tv({ base: "h-full flex-1 resize-none rounded-none border-0 shadow-none ring-0 outline-none focus-visible:ring-0 disabled:bg-transparent aria-invalid:ring-0 dark:bg-transparent dark:disabled:bg-transparent" });
// src/components/starwind/input-group/InputGroup.astro
createAstro("https://astro.build");
var $$InputGroup = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$InputGroup;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} role="group"${addAttribute(inputGroup({ class: className }), "class")} data-slot="input-group">${renderSlot($$result, $$slots["default"])}</div>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/starwind/input-group/InputGroup.astro", void 0);
// src/components/starwind/input-group/InputGroupAddon.astro
createAstro("https://astro.build");
var $$InputGroupAddon = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$InputGroupAddon;
	const { align, class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} role="group"${addAttribute(align, "data-align")}${addAttribute(inputGroupAddon({
		align,
		class: className
	}), "class")} data-slot="input-group-addon">${renderSlot($$result, $$slots["default"])}</div>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/starwind/input-group/InputGroupAddon.astro", void 0);
// src/components/starwind/input-group/InputGroupButton.astro
createAstro("https://astro.build");
var $$InputGroupButton = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$InputGroupButton;
	const { type = "button", variant = "ghost", size, class: className, ...rest } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"type": type,
		"data-size": size,
		"size": size,
		"variant": variant,
		"class": inputGroupButton({
			size,
			class: className
		}),
		...rest
	}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/starwind/input-group/InputGroupButton.astro", void 0);
// src/components/starwind/input-group/InputGroupInput.astro
createAstro("https://astro.build");
// src/components/starwind/input-group/InputGroupText.astro
createAstro("https://astro.build");
tv({
	base: [
		"border-input dark:bg-input/30 text-foreground ring-offset-background min-h-10 w-full rounded-md border bg-transparent shadow-xs",
		"focus-visible:border-outline focus-visible:ring-outline/50 transition-[color,box-shadow] focus-visible:ring-3 focus-visible:transition-none",
		"file:text-foreground file:border-0 file:bg-transparent file:text-sm file:font-medium",
		"disabled:cursor-not-allowed disabled:opacity-50",
		"data-error-visible:border-error data-error-visible:focus-visible:ring-error/40",
		"peer placeholder:text-muted-foreground"
	],
	variants: { size: {
		sm: "min-h-9 px-2 py-1 text-sm",
		md: "min-h-10 px-3 py-2 text-base",
		lg: "min-h-12 px-4 py-3 text-lg"
	} },
	defaultVariants: { size: "md" }
});
// src/components/starwind/textarea/Textarea.astro
createAstro("https://astro.build");
// src/components/starwind/input-group/InputGroupTextarea.astro
createAstro("https://astro.build");
// src/components/starwind/combobox/ComboboxClear.astro
createAstro("https://astro.build");
// src/components/starwind/combobox/ComboboxContent.astro
createAstro("https://astro.build");
var $$ComboboxContent = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxContent;
	const { align = "start", alignOffset = 0, avoidCollisions = true, class: className, side = "bottom", sideOffset = 4, size = "md", portalContainer, disablePortal = false, ...rest } = Astro.props;
	return renderTemplate`${renderComponent($$result, "ComboboxPrimitive.Portal", Combobox.Portal, {
		"container": portalContainer,
		"disabled": disablePortal,
		"data-slot": "combobox-portal"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ComboboxPrimitive.Positioner", Combobox.Positioner, {
		"align": align,
		"alignOffset": alignOffset,
		"avoidCollisions": avoidCollisions,
		"side": side,
		"sideOffset": sideOffset,
		"data-slot": "combobox-positioner"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ComboboxPrimitive.Popup", Combobox.Popup, {
		"class": comboboxContent({
			size,
			class: className
		}),
		"align": align,
		"alignOffset": alignOffset,
		"avoidCollisions": avoidCollisions,
		"side": side,
		"sideOffset": sideOffset,
		...rest,
		"data-size": size,
		"data-slot": "combobox-content"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ComboboxPrimitive.List", Combobox.List, {
		"class": comboboxList(),
		"data-slot": "combobox-list"
	}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}` })}` })}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/starwind/combobox/ComboboxContent.astro", void 0);
// src/components/starwind/combobox/ComboboxEmpty.astro
createAstro("https://astro.build");
var $$ComboboxEmpty = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxEmpty;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${renderComponent($$result, "ComboboxPrimitive.Empty", Combobox.Empty, {
		"class": comboboxEmpty({ class: className }),
		...rest,
		"data-slot": "combobox-empty"
	}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/starwind/combobox/ComboboxEmpty.astro", void 0);
// src/components/starwind/combobox/ComboboxGroup.astro
createAstro("https://astro.build");
var $$ComboboxGroup = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxGroup;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${renderComponent($$result, "ComboboxPrimitive.Group", Combobox.Group, {
		"class": comboboxGroup({ class: className }),
		...rest,
		"data-slot": "combobox-group"
	}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/starwind/combobox/ComboboxGroup.astro", void 0);
// src/components/starwind/combobox/ComboboxGroupLabel.astro
createAstro("https://astro.build");
var $$ComboboxGroupLabel = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxGroupLabel;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${renderComponent($$result, "ComboboxPrimitive.GroupLabel", Combobox.GroupLabel, {
		"class": comboboxGroupLabel({ class: className }),
		...rest,
		"data-slot": "combobox-group-label"
	}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/starwind/combobox/ComboboxGroupLabel.astro", void 0);
// node_modules/@tabler/icons/icons/outline/chevron-down.svg
var chevron_down_default = createSvgComponent({
	"meta": {
		"src": "/_astro/chevron-down.CNCACQ8G.svg",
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
		"class": "icon icon-tabler icons-tabler-outline icon-tabler-chevron-down"
	},
	"children": "\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M6 9l6 6l6 -6\" />\n",
	"styles": []
});
// src/components/starwind/combobox/ComboboxInput.astro
createAstro("https://astro.build");
var $$ComboboxInput = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxInput;
	const { class: className, disabled = false, size = "md", variant, showClear = false, showTrigger = true, ...rest } = Astro.props;
	return renderTemplate`${renderComponent($$result, "InputGroup", $$InputGroup, {
		"class": comboboxInputGroup({
			size,
			class: className,
			variant
		}),
		"data-size": size,
		"data-sw-combobox-input-group": ""
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ComboboxPrimitive.Input", Combobox.Input, {
		"class": comboboxInput({ variant }),
		"disabled": disabled,
		...rest,
		"data-slot": "combobox-input"
	})}${renderComponent($$result, "InputGroupAddon", $$InputGroupAddon, { "align": "inline-end" }, { "default": ($$result) => renderTemplate`${showTrigger && renderTemplate`${renderComponent($$result, "ComboboxPrimitive.Trigger", Combobox.Trigger, {
		"asChild": true,
		"disabled": disabled,
		"data-slot": "combobox-trigger"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "InputGroupButton", $$InputGroupButton, {
		"size": "icon-sm",
		"variant": "ghost",
		"disabled": disabled,
		"class": "group-has-data-[slot=combobox-clear]/input-group:hidden",
		"data-slot": "combobox-trigger"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ChevronDown", chevron_down_default, { "class": "text-muted-foreground pointer-events-none size-4" })}` })}` })}`}${showClear && renderTemplate`${renderComponent($$result, "ComboboxPrimitive.Clear", Combobox.Clear, {
		"asChild": true,
		"disabled": disabled,
		"aria-label": "Clear selection",
		"data-slot": "combobox-clear"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "InputGroupButton", $$InputGroupButton, {
		"size": "icon-sm",
		"variant": "ghost",
		"disabled": disabled,
		"data-slot": "combobox-clear"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "X", x_default, { "class": "text-muted-foreground pointer-events-none size-4" })}` })}` })}`}` })}${renderSlot($$result, $$slots["default"])}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/starwind/combobox/ComboboxInput.astro", void 0);
// src/components/starwind/combobox/ComboboxInputGroup.astro
createAstro("https://astro.build");
// node_modules/@tabler/icons/icons/outline/check.svg
var check_default = createSvgComponent({
	"meta": {
		"src": "/_astro/check.BH317kgg.svg",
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
		"class": "icon icon-tabler icons-tabler-outline icon-tabler-check"
	},
	"children": "\n  <path stroke=\"none\" d=\"M0 0h24v24H0z\" fill=\"none\" />\n  <path d=\"M5 12l5 5l10 -10\" />\n",
	"styles": []
});
// src/components/starwind/combobox/ComboboxItem.astro
createAstro("https://astro.build");
var $$ComboboxItem = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxItem;
	const { class: className, disabled = false, indicatorClass: indicatorClassName, inset = false, showIndicator = true, value, ...rest } = Astro.props;
	return renderTemplate`${renderComponent($$result, "ComboboxPrimitive.Item", Combobox.Item, {
		"class": comboboxItem({
			inset,
			disabled,
			class: className
		}),
		"disabled": disabled,
		"value": value,
		...rest,
		"data-slot": "combobox-item"
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ComboboxPrimitive.ItemText", Combobox.ItemText, {
		"class": comboboxItemText(),
		"data-slot": "combobox-item-text"
	}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}${showIndicator && renderTemplate`${renderComponent($$result, "ComboboxPrimitive.ItemIndicator", Combobox.ItemIndicator, {
		"class": comboboxItemIndicator({ class: indicatorClassName }),
		"data-slot": "combobox-item-indicator"
	}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["indicator"], renderTemplate`${renderComponent($$result, "Check", check_default, { "class": "size-4" })}`)}` })}`}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/starwind/combobox/ComboboxItem.astro", void 0);
// src/components/starwind/combobox/ComboboxItemIndicator.astro
createAstro("https://astro.build");
// src/components/starwind/combobox/ComboboxItemText.astro
createAstro("https://astro.build");
// src/components/starwind/combobox/ComboboxLabel.astro
createAstro("https://astro.build");
// src/components/starwind/combobox/ComboboxSeparator.astro
createAstro("https://astro.build");
var $$ComboboxSeparator = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ComboboxSeparator;
	const { class: className, ...rest } = Astro.props;
	return renderTemplate`${renderComponent($$result, "ComboboxPrimitive.Separator", Combobox.Separator, {
		"class": comboboxSeparator({ class: className }),
		...rest,
		"data-slot": "combobox-separator"
	})}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/starwind/combobox/ComboboxSeparator.astro", void 0);
// src/components/starwind/combobox/ComboboxTrigger.astro
createAstro("https://astro.build");
// src/components/starwind/combobox/ComboboxValue.astro
createAstro("https://astro.build");
export { $$ComboboxGroup as a, $$Combobox as c, $$ComboboxGroupLabel as i, $$ComboboxItem as n, $$ComboboxEmpty as o, $$ComboboxInput as r, $$ComboboxContent as s, $$ComboboxSeparator as t };
