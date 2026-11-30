import { t as __exportAll } from "./rolldown-runtime_782esTHO.mjs";
import { m as maybeRenderHead, o as renderComponent, p as renderTemplate, s as Fragment, u as renderSlot, y as addAttribute } from "./server_C5rgh8w6.mjs";
import { t as createAstro } from "./compiler_DZMPmd6V.mjs";
import { a as $$Paragraph, h as createComponent, m as renderScript, p as $$Heading, t as $$Layout } from "./Layout_ztpL6R28.mjs";
import { n as $$BaseContainer, t as $$Card } from "./card_D3JS1U8V.mjs";
import { t as $$MenuButton } from "./MenuButton_DivEX8AO.mjs";
import { t as $$GlobalBackButton } from "./GlobalBackButton_DTnSNvbk.mjs";
import { a as $$ComboboxGroup, c as $$Combobox, i as $$ComboboxGroupLabel, n as $$ComboboxItem, o as $$ComboboxEmpty, r as $$ComboboxInput, s as $$ComboboxContent, t as $$ComboboxSeparator } from "./combobox_DLfn2qZP.mjs";
import { c as getAllUsers } from "./queries_rQzUYpaZ.mjs";
// src/components/cards/UserOverviewCard.astro
createAstro("https://astro.build");
var $$UserOverviewCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$UserOverviewCard;
	const { id, className, ...rest } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Card", $$Card, {
		"class": `grid place-content-center relative bg-(--primary-color) shadow-md h-[190px] w-full md:max-w-[320px] ${className ?? ""}`,
		"id": id,
		...rest
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="absolute top-[16px] left-[16px] z-[1000]">${renderSlot($$result, $$slots["profile_image"])}</div><div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col gap-1 text-center">${renderSlot($$result, $$slots["user_profile_card_user_name"])}<div>${renderSlot($$result, $$slots["user_profile_card_user_position"])}</div></div>` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/cards/UserOverviewCard.astro", void 0);
// src/components/containers/UsersOverviewCardsContainer.astro
createAstro("https://astro.build");
var $$UsersOverviewCardsContainer = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$UsersOverviewCardsContainer;
	const { class: className, id, cards = [] } = Astro.props;
	return renderTemplate`${renderComponent($$result, "BaseContainer", $$BaseContainer, {
		"id": id,
		"class": className
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="grid w-full grid-cols-1 gap-4 px-2 py-4 md:grid-cols-[repeat(auto-fit,minmax(320px,320px))]">${cards.map((card) => renderTemplate`<a${addAttribute(`/users/${card.slug}`, "href")} data-user-card${addAttribute(card.username, "data-username")} class="block w-full rounded-xl transition-transform outline-none hover:scale-[1.02] focus-visible:ring-3 focus-visible:ring-(--secondary-color)">${renderComponent($$result, "UserOverviewCard", $$UserOverviewCard, {}, {
		"profile_image": ($$result) => renderTemplate`<img${addAttribute(card.image_src, "src")} class="h-[40px] w-[40px] object-fit rounded-full">`,
		"user_profile_card_user_name": ($$result) => renderTemplate`${renderComponent($$result, "Paragraph", $$Paragraph, {
			"class": "font-semibold text-(--tertiary-color)",
			"slot": "user_profile_card_user_name"
		}, { "default": ($$result) => renderTemplate`${card.position}` })}`,
		"user_profile_card_user_position": ($$result) => renderTemplate`${renderComponent($$result, "Heading", $$Heading, {
			"size": "2xl",
			"as": "h3",
			"class": "text-(--secondary-color)",
			"variant": "overview_card_heading",
			"slot": "user_profile_card_user_position"
		}, { "default": ($$result) => renderTemplate`${card.username}` })}`
	})}</a>`)}</div>` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/containers/UsersOverviewCardsContainer.astro", void 0);
// src/components/filters/UsersFilter.astro
createAstro("https://astro.build");
var $$UsersFilter = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$UsersFilter;
	const { usernames, containerId, inputId, class: className } = Astro.props;
	const groupedUsers = [...new Set(usernames.filter((username) => !!username))].sort((a, b) => a.localeCompare(b, "en")).reduce((acc, username) => {
		const letter = username.charAt(0).toUpperCase();
		acc[letter] ??= [];
		acc[letter].push(username);
		return acc;
	}, {});
	const letters = Object.keys(groupedUsers).sort((a, b) => a.localeCompare(b, "en"));
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["flex", className], "class:list")} data-user-filter${addAttribute(inputId, "data-input-id")}${addAttribute(containerId, "data-container-id")}>${renderComponent($$result, "Combobox", $$Combobox, {
		"filterMode": "startsWith",
		"locale": "en",
		"name": `${inputId}_name`,
		"defaultValue": "select_user",
		"class": "author-filter-select-input",
		"id": `${inputId}_root`
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ComboboxInput", $$ComboboxInput, {
		"id": inputId,
		"aria-label": "users",
		"placeholder": "Search user",
		"variant": "user_filter_select"
	})}${renderComponent($$result, "ComboboxContent", $$ComboboxContent, { "class": "border-0" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ComboboxEmpty", $$ComboboxEmpty, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Paragraph", $$Paragraph, {}, { "default": ($$result) => renderTemplate`No users` })}` })}${renderComponent($$result, "ComboboxItem", $$ComboboxItem, {
		"class": "cursor-pointer",
		"value": "all",
		"disabled": true
	}, { "default": ($$result) => renderTemplate`
        Select a user
      ` })}${letters.map((letter, index) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${index > 0 && renderTemplate`${renderComponent($$result, "ComboboxSeparator", $$ComboboxSeparator, {})}`}${renderComponent($$result, "ComboboxGroup", $$ComboboxGroup, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ComboboxGroupLabel", $$ComboboxGroupLabel, { "class": "font-bold text-md text-gray-400" }, { "default": ($$result) => renderTemplate`${letter}` })}${groupedUsers[letter].map((username) => renderTemplate`${renderComponent($$result, "ComboboxItem", $$ComboboxItem, {
		"class": "cursor-pointer",
		"value": username.toLowerCase()
	}, { "default": ($$result) => renderTemplate`${username}` })}`)}` })}` })}`)}` })}` })}</div>${renderScript($$result, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/filters/UsersFilter.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/filters/UsersFilter.astro", void 0);
// src/pages/users/index.astro
var users_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	const users = await getAllUsers();
	const { isUserLoggedIn = true } = Astro.props;
	const usernames = users.map((user) => user.username);
	const menuButtonImage = "images/john_doe.jpg";
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Users" }, {
		"head": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="flex justify-between items-center">${renderComponent($$result, "Heading", $$Heading, {
			"class": "uppercase font-semibold text-(--secondary-color)",
			"as": "h1",
			"size": "3xl"
		}, { "default": ($$result) => renderTemplate`
      Users
    ` })}${isUserLoggedIn && renderTemplate`${renderComponent($$result, "MenuButton", $$MenuButton, { "image_src": menuButtonImage })}`}</div>`,
		"body": ($$result) => renderTemplate`<div class="flex flex-col gap-2"><div class="filter-and-dashboard-back-button-container flex justify-between items-end flex-row mb-3">${renderComponent($$result, "UsersFilter", $$UsersFilter, {
			"usernames": usernames,
			"containerId": "users-overview-cards",
			"inputId": "users-filter"
		})}${renderComponent($$result, "GlobalBackButton", $$GlobalBackButton, {
			"as": "a",
			"href": "/dashboard"
		}, { "default": ($$result) => renderTemplate`
        dashboard
      ` })}</div>${renderComponent($$result, "UsersOverviewCardsContainer", $$UsersOverviewCardsContainer, {
			"slot": "body",
			"id": "users-overview-cards",
			"cards": users
		})}</div>`
	})}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/pages/users/index.astro", void 0);
var $$file = "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/pages/users/index.astro";
var $$url = "/users";
// \0virtual:astro:page:src/pages/users/index@_@astro
var page = () => users_exports;
export { page };
