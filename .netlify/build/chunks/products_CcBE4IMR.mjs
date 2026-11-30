import { t as __exportAll } from "./rolldown-runtime_782esTHO.mjs";
import { m as maybeRenderHead, o as renderComponent, p as renderTemplate } from "./server_C5rgh8w6.mjs";
import { t as createAstro } from "./compiler_DZMPmd6V.mjs";
import { d as getProductCategories } from "./queries_Jf6ugn8N.mjs";
import { t as $$MainLayout } from "./MainLayout_C-L4knCD.mjs";
import { h as createComponent, p as $$Heading } from "./Layout_ztpL6R28.mjs";
import { t as $$GlobalBackButton } from "./GlobalBackButton_DTnSNvbk.mjs";
import { a as $$ProductsOverviewCardsContainer, i as $$EditProductOverviewCardDialog, n as $$AddProductDialogButton, o as $$ProductsFilter, r as $$ConfirmDeleteProductCategoryDialog, t as $$AddProductDialog } from "./AddProductDialog_B_4IQmEQ.mjs";
import { t as $$MenuButton } from "./MenuButton_DivEX8AO.mjs";
// src/pages/products.astro
var products_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Products,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Products = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Products;
	const { isUserLoggedIn = true } = Astro.props;
	const productCategories = await getProductCategories();
	console.log("Product categories: ", productCategories);
	const productNames = productCategories.map((category) => category.product_category_name);
	const menuButtonImage = "images/john_doe.jpg";
	return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": "Products" }, {
		"default": ($$result) => renderTemplate`${renderComponent($$result, "AddProductDialog", $$AddProductDialog, { "productCategories": productCategories })}${renderComponent($$result, "EditProductOverviewCardDialog", $$EditProductOverviewCardDialog, {})}${renderComponent($$result, "ConfirmDeleteProductCategoryDialog", $$ConfirmDeleteProductCategoryDialog, {})}${renderComponent($$result, "AddProductDialogButton", $$AddProductDialogButton, {})}`,
		"head": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="flex justify-between items-center">${renderComponent($$result, "Heading", $$Heading, {
			"class": "uppercase font-semibold text-(--secondary-color)",
			"as": "h1",
			"size": "3xl"
		}, { "default": ($$result) => renderTemplate`
      Products
    ` })}${isUserLoggedIn && renderTemplate`${renderComponent($$result, "MenuButton", $$MenuButton, { "image_src": menuButtonImage })}`}</div>`,
		"body": ($$result) => renderTemplate`<div class="flex flex-col gap-2"><div class="filter-and-dashboard-back-button-container flex justify-between items-end flex-row mb-3">${renderComponent($$result, "ProductsFilter", $$ProductsFilter, {
			"productNames": productNames,
			"containerId": "products-overview-cards",
			"inputId": "products-filter"
		})}${renderComponent($$result, "GlobalBackButton", $$GlobalBackButton, {
			"as": "a",
			"href": "/dashboard"
		}, { "default": ($$result) => renderTemplate`
        dashboard
      ` })}</div>${renderComponent($$result, "ProductsOverviewCardsContainer", $$ProductsOverviewCardsContainer, {
			"slot": "body",
			"id": "products-overview-cards",
			"cards": productCategories
		})}</div>`
	})}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/pages/products.astro", void 0);
var $$file = "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/pages/products.astro";
var $$url = "/products";
// \0virtual:astro:page:src/pages/products@_@astro
var page = () => products_exports;
export { page };
