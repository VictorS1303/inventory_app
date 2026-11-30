import { m as maybeRenderHead, o as renderComponent, p as renderTemplate, t as spreadAttributes, u as renderSlot, y as addAttribute } from "./server_C5rgh8w6.mjs";
import { h as createComponent, s as $$Button } from "./Layout_ztpL6R28.mjs";
import { t as createAstro } from "./compiler_DZMPmd6V.mjs";
import { tv } from "tailwind-variants";
// src/components/starwind/label/variants.ts
var label = tv({
	base: ["text-foreground leading-none font-medium", "peer-disabled:cursor-not-allowed peer-disabled:opacity-70 has-[+:disabled]:cursor-not-allowed has-[+:disabled]:opacity-70"],
	variants: { size: {
		sm: "text-sm",
		md: "text-base",
		lg: "text-lg"
	} },
	defaultVariants: { size: "md" }
});
// src/components/starwind/label/Label.astro
createAstro("https://astro.build");
var $$Label = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Label;
	const { size, class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<label${spreadAttributes(rest)} data-sw-label${addAttribute(label({
		size,
		class: className
	}), "class")} data-slot="label">${renderSlot($$result, $$slots["default"])}</label>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/starwind/label/Label.astro", void 0);
// src/components/starwind/label/index.ts
var label_default = $$Label;
// src/components/buttons/SubmitButton.astro
createAstro("https://astro.build");
var $$SubmitButton = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$SubmitButton;
	const { text, variant, ...rest } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"class": "w-full text-white uppercase font-semibold tracking-wide rounded-md",
		...rest,
		"variant": "submit_button",
		"type": "submit"
	}, { "default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/buttons/SubmitButton.astro", void 0);
export { label_default as n, $$SubmitButton as t };
