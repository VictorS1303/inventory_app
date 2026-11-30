import { t as __exportAll } from "./rolldown-runtime_782esTHO.mjs";
import { m as maybeRenderHead, o as renderComponent, p as renderTemplate, u as renderSlot, y as addAttribute } from "./server_C5rgh8w6.mjs";
import { t as createAstro } from "./compiler_DZMPmd6V.mjs";
import { n as $$BaseContainer, t as $$Card } from "./card_D3JS1U8V.mjs";
import { h as createComponent, p as $$Heading } from "./Layout_ztpL6R28.mjs";
import { t as $$MainLayout } from "./MainLayout_C-L4knCD.mjs";
import { t as $$MenuButton } from "./MenuButton_DivEX8AO.mjs";
// src/components/cards/DashboardOverviewCard.astro
createAstro("https://astro.build");
var $$DashboardOverviewCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DashboardOverviewCard;
	const { id, className, ...rest } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Card", $$Card, {
		"class": `grid place-content-center relative bg-(--primary-color) shadow-md h-[190px] w-full ${className ?? ""}`,
		"id": id,
		...rest
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="absolute top-[16px] left-[16px] z-[1000] text-(--tertiary-color)">${renderSlot($$result, $$slots["icon"])}</div><div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">${renderSlot($$result, $$slots["dashboard_card_title"])}</div>${renderSlot($$result, $$slots["default"])}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/cards/DashboardOverviewCard.astro", void 0);
// src/components/containers/OverviewCardsContainer.astro
createAstro("https://astro.build");
var $$OverviewCardsContainer = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$OverviewCardsContainer;
	const { class: className, id, href, cards = [] } = Astro.props;
	return renderTemplate`${renderComponent($$result, "BaseContainer", $$BaseContainer, {
		"id": id,
		"class": className
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="grid w-full grid-cols-1 justify-start gap-4 px-2 md:grid-cols-[repeat(auto-fill,320px)]">${cards.map((card) => renderTemplate`<a${addAttribute(card.href, "href")} class="block w-full rounded-xl transition-transform outline-none hover:scale-[1.02] focus-visible:ring-3 focus-visible:ring-(--secondary-color)">${renderComponent($$result, "DashboardOverviewCard", $$DashboardOverviewCard, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Heading", $$Heading, {
		"size": "2xl",
		"as": "h3",
		"variant": "overview_card_heading"
	}, { "default": ($$result) => renderTemplate`${card.dashboard_item}` })}` })}</a>`)}</div>` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/containers/OverviewCardsContainer.astro", void 0);
// src/pages/dashboard.astro
var dashboard_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Dashboard,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Dashboard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Dashboard;
	const { isUserLoggedIn = true } = Astro.props;
	const cards = [{
		dashboard_item: "Users",
		href: "/users"
	}, {
		dashboard_item: "Products",
		href: "/products"
	}];
	const menuButtonImage = "images/john_doe.jpg";
	return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Dashboard" }, {
		"head": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="flex justify-between items-center">${renderComponent($$result, "Heading", $$Heading, {
			"class": "uppercase font-semibold",
			"as": "h1",
			"size": "3xl"
		}, { "default": ($$result) => renderTemplate`
      Dashboard
    ` })}${isUserLoggedIn && renderTemplate`${renderComponent($$result, "MenuButton", $$MenuButton, { "image_src": menuButtonImage })}`}</div>`,
		"body": ($$result) => renderTemplate`${renderComponent($$result, "OverviewCardsContainer", $$OverviewCardsContainer, {
			"slot": "body",
			"cards": cards
		})}`
	})}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/pages/dashboard.astro", void 0);
var $$file = "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/pages/dashboard.astro";
var $$url = "/dashboard";
// \0virtual:astro:page:src/pages/dashboard@_@astro
var page = () => dashboard_exports;
export { page };
