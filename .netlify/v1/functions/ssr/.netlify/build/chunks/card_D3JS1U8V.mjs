import { m as maybeRenderHead, p as renderTemplate, t as spreadAttributes, u as renderSlot, y as addAttribute } from "./server_C5rgh8w6.mjs";
import { h as createComponent } from "./Layout_ztpL6R28.mjs";
import { t as createAstro } from "./compiler_DZMPmd6V.mjs";
import { tv } from "tailwind-variants";
// src/components/containers/BaseContainer.astro
createAstro("https://astro.build");
var $$BaseContainer = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$BaseContainer;
	const { class: className, id } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(id, "id")}${addAttribute(`${className ?? ""} w-full flex-1`, "class")}>${renderSlot($$result, $$slots["default"])}</div>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/containers/BaseContainer.astro", void 0);
// src/components/starwind/card/variants.ts
var card = tv({
	base: [
		"bg-card text-card-foreground group/card ring-border flex flex-col gap-(--card-spacing) rounded-xl py-(--card-spacing) ring-1",
		"has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0",
		"*:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl"
	],
	variants: { size: {
		sm: "[--card-spacing:--spacing(4)] text-sm",
		md: "[--card-spacing:--spacing(5)]"
	} },
	defaultVariants: { size: "md" }
});
tv({ base: "col-start-2 row-span-2 row-start-1 self-start justify-self-end" });
tv({ base: "px-(--card-spacing)" });
tv({ base: "text-muted-foreground text-base group-data-[size=sm]/card:text-sm" });
tv({ base: "bg-muted/50 flex items-center rounded-b-xl border-t p-(--card-spacing)" });
tv({ base: ["@container/card-header grid auto-rows-min items-start gap-1 px-(--card-spacing)", "has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto]"] });
tv({ base: "font-heading text-xl leading-snug font-medium group-data-[size=sm]/card:text-base" });
// src/components/starwind/card/Card.astro
createAstro("https://astro.build");
var $$Card = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Card;
	const { size = "md", class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<div${spreadAttributes(rest)} data-sw-card${addAttribute(card({
		size,
		class: className
	}), "class")}${addAttribute(size, "data-size")} data-slot="card">${renderSlot($$result, $$slots["default"])}</div>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/starwind/card/Card.astro", void 0);
// src/components/starwind/card/CardAction.astro
createAstro("https://astro.build");
// src/components/starwind/card/CardContent.astro
createAstro("https://astro.build");
// src/components/starwind/card/CardDescription.astro
createAstro("https://astro.build");
// src/components/starwind/card/CardFooter.astro
createAstro("https://astro.build");
// src/components/starwind/card/CardHeader.astro
createAstro("https://astro.build");
// src/components/starwind/card/CardTitle.astro
createAstro("https://astro.build");
export { $$BaseContainer as n, $$Card as t };
