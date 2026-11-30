import { t as __exportAll } from "./rolldown-runtime_782esTHO.mjs";
import { m as maybeRenderHead, o as renderComponent, p as renderTemplate, s as Fragment, u as renderSlot, y as addAttribute } from "./server_C5rgh8w6.mjs";
import { t as createAstro } from "./compiler_DZMPmd6V.mjs";
import { t as $$MainLayout } from "./MainLayout_C-L4knCD.mjs";
import { t as $$GlobalBackButton } from "./GlobalBackButton_DTnSNvbk.mjs";
import { a as $$Paragraph, h as createComponent, m as renderScript, p as $$Heading } from "./Layout_ztpL6R28.mjs";
import { a as $$ComboboxGroup, c as $$Combobox, i as $$ComboboxGroupLabel, n as $$ComboboxItem, o as $$ComboboxEmpty, r as $$ComboboxInput, s as $$ComboboxContent, t as $$ComboboxSeparator } from "./combobox_DLfn2qZP.mjs";
import { n as $$BaseContainer, t as $$Card } from "./card_D3JS1U8V.mjs";
import { f as getProducts } from "./queries_Jf6ugn8N.mjs";
// src/layouts/ProductPageLayout.astro
createAstro("https://astro.build");
var $$ProductPageLayout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ProductPageLayout;
	const { title } = Astro.props;
	return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": title ?? "Product Information Page" }, {
		"head": ($$result) => renderTemplate`${renderSlot($$result, $$slots["head"])}`,
		"body": ($$result) => renderTemplate`${renderSlot($$result, $$slots["product_overview"])}`
	})}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/layouts/ProductPageLayout.astro", void 0);
// src/components/filters/CategoriesFilter.astro
createAstro("https://astro.build");
var $$CategoriesFilter = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$CategoriesFilter;
	const { categoryNames, containerId, inputId, class: className } = Astro.props;
	const groupedProducts = [...new Set(categoryNames.filter((product) => !!product))].sort((a, b) => a.localeCompare(b, "en")).reduce((acc, product) => {
		const letter = product.charAt(0).toUpperCase();
		acc[letter] ??= [];
		acc[letter].push(product);
		return acc;
	}, {});
	const letters = Object.keys(groupedProducts).sort((a, b) => a.localeCompare(b, "en"));
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["flex", className], "class:list")} data-product-filter${addAttribute(inputId, "data-input-id")}${addAttribute(containerId, "data-container-id")}>${renderComponent($$result, "Combobox", $$Combobox, {
		"filterMode": "startsWith",
		"locale": "en",
		"name": `${inputId}_name`,
		"defaultValue": "select_user",
		"class": "author-filter-select-input",
		"id": `${inputId}_root`
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ComboboxInput", $$ComboboxInput, {
		"id": inputId,
		"aria-label": "users",
		"placeholder": "Search product category",
		"variant": "user_filter_select"
	})}${renderComponent($$result, "ComboboxContent", $$ComboboxContent, { "class": "border-0" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ComboboxEmpty", $$ComboboxEmpty, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Paragraph", $$Paragraph, {}, { "default": ($$result) => renderTemplate`No products` })}` })}${renderComponent($$result, "ComboboxItem", $$ComboboxItem, {
		"class": "cursor-pointer",
		"value": "all",
		"disabled": true
	}, { "default": ($$result) => renderTemplate`
        Select product category
      ` })}${letters.map((letter, index) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${index > 0 && renderTemplate`${renderComponent($$result, "ComboboxSeparator", $$ComboboxSeparator, {})}`}${renderComponent($$result, "ComboboxGroup", $$ComboboxGroup, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ComboboxGroupLabel", $$ComboboxGroupLabel, { "class": "font-bold text-md text-gray-400" }, { "default": ($$result) => renderTemplate`${letter}` })}${groupedProducts[letter].map((product) => renderTemplate`${renderComponent($$result, "ComboboxItem", $$ComboboxItem, {
		"class": "cursor-pointer",
		"value": product.toLowerCase()
	}, { "default": ($$result) => renderTemplate`${product}` })}`)}` })}` })}`)}` })}` })}</div>${renderScript($$result, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/filters/CategoriesFilter.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/filters/CategoriesFilter.astro", void 0);
// src/components/cards/ProductTypeOverviewCard.astro
createAstro("https://astro.build");
var $$ProductTypeOverviewCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ProductTypeOverviewCard;
	const { class: className, id, image_src, product_item_name, product_item_image, ...rest } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Card", $$Card, {
		"class": `grid place-content-center relative bg-(--primary-color) shadow-md h-[190px] w-full ${className ?? ""}`,
		"id": id,
		...rest
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="absolute top-[16px] left-[16px]">${renderSlot($$result, $$slots["product_image"])}</div><div class="absolute inset-0 flex flex-col items-center justify-center gap-1 text-center">${renderSlot($$result, $$slots["product_card_product_name"])}</div>` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/cards/ProductTypeOverviewCard.astro", void 0);
// src/components/containers/ProductTypeOverviewCardsContainer.astro
createAstro("https://astro.build");
var $$ProductTypeOverviewCardsContainer = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ProductTypeOverviewCardsContainer;
	const { class: className, category, id, product_item_image, product_item_name, cards = [] } = Astro.props;
	return renderTemplate`${renderComponent($$result, "BaseContainer", $$BaseContainer, {
		"id": id,
		"class": className
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="grid w-full grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] justify-start gap-4 px-2 py-4">${cards.length > 0 ? cards.map((card) => renderTemplate`<a class="relative w-full"${addAttribute(`/products/${category.toLowerCase()}/${card.slug}`, "href")}>${renderComponent($$result, "ProductTypeOverviewCard", $$ProductTypeOverviewCard, {
		"data-product-card": true,
		"data-product-name": card.product_item_name
	}, {
		"product_image": ($$result) => renderTemplate`<img${addAttribute(card.product_item_image, "src")} class="h-[40px] w-[40px] object-cover rounded-full"${addAttribute(`${card.product_item_name} image`, "alt")}>`,
		"product_card_product_name": ($$result) => renderTemplate`${renderComponent($$result, "Heading", $$Heading, {
			"size": "2xl",
			"as": "h3",
			"class": "text-(--secondary-color)",
			"variant": "overview_card_heading",
			"slot": "product_card_product_name"
		}, { "default": ($$result) => renderTemplate`${card.product_item_name}` })}`
	})}</a>`) : renderTemplate`<p>No products found.</p>`}</div>` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/containers/ProductTypeOverviewCardsContainer.astro", void 0);
// src/pages/products/[category]/index.astro
var _category__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	const { category } = Astro.params;
	const allProducts = await getProducts();
	const products = allProducts.filter((product) => product.product_category?.toLowerCase() === category?.toLowerCase());
	const selectedCategory = products[0]?.product_category ?? category ?? "";
	const categoryNames = products.map((product) => product.product_item_name);
	const titleUppercased = selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1);
	console.log("Category:", category);
	console.log("All products:", allProducts.length);
	console.log("Filtered products:", products.length);
	console.log("Filtered data:", products);
	return renderTemplate`${renderComponent($$result, "ProductPageLayout", $$ProductPageLayout, { "title": titleUppercased }, {
		"head": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="flex justify-between items-center">${renderComponent($$result, "Heading", $$Heading, {
			"class": "uppercase font-semibold text-(--secondary-color)",
			"as": "h1",
			"size": "3xl"
		}, { "default": ($$result) => renderTemplate`${selectedCategory}` })}${renderComponent($$result, "GlobalBackButton", $$GlobalBackButton, {
			"class": "hidden md:flex",
			"as": "a",
			"href": "/products"
		}, { "default": ($$result) => renderTemplate`
      products
    ` })}</div>`,
		"product_overview": ($$result) => renderTemplate`<div class="flex flex-col gap-2"><div class="flex justify-between items-end gap-2 mb-3">${renderComponent($$result, "CategoriesFilter", $$CategoriesFilter, {
			"categoryNames": categoryNames,
			"containerId": "product-overview-cards",
			"inputId": "product-category-filter"
		})}${renderComponent($$result, "GlobalBackButton", $$GlobalBackButton, {
			"class": "flex md:hidden",
			"as": "a",
			"href": "/products"
		})}</div>${renderComponent($$result, "ProductTypeOverviewCardsContainer", $$ProductTypeOverviewCardsContainer, {
			"id": "product-overview-cards",
			"category": selectedCategory,
			"cards": products
		})}</div>`
	})}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/pages/products/[category]/index.astro", void 0);
var $$file = "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/pages/products/[category]/index.astro";
var $$url = "/products/[category]";
// \0virtual:astro:page:src/pages/products/[category]/index@_@astro
var page = () => _category__exports;
export { page };
