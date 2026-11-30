import { t as __exportAll } from "./rolldown-runtime_782esTHO.mjs";
import { m as maybeRenderHead, o as renderComponent, p as renderTemplate, t as spreadAttributes, u as renderSlot, y as addAttribute } from "./server_C5rgh8w6.mjs";
import { t as createAstro } from "./compiler_DZMPmd6V.mjs";
import { t as $$GlobalBackButton } from "./GlobalBackButton_DTnSNvbk.mjs";
import { a as $$Paragraph, c as $$DialogTrigger, d as $$Dialog, h as createComponent, l as $$DialogContent, m as renderScript, o as $$DialogCloseXButton, p as $$Heading, s as $$Button, u as $$DialogClose } from "./Layout_ztpL6R28.mjs";
import { t as $$MainLayout } from "./MainLayout_C-L4knCD.mjs";
import { f as getProducts } from "./queries_Jf6ugn8N.mjs";
import { n as $$BaseContainer, t as $$Card } from "./card_D3JS1U8V.mjs";
import { t as $$Input } from "./input_B66B2h1s.mjs";
import { t as $$Dropzone } from "./dropzone_DE0mFE7X.mjs";
import { n as label_default, t as $$SubmitButton } from "./SubmitButton_BHggpweA.mjs";
// src/layouts/ProductStockPageLayout.astro
createAstro("https://astro.build");
var $$ProductStockPageLayout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ProductStockPageLayout;
	const { title } = Astro.props;
	return renderTemplate`${renderComponent($$result, "MainLayout", $$MainLayout, { "title": title }, {
		"default": ($$result) => renderTemplate`${renderSlot($$result, $$slots["default"])}`,
		"head": ($$result) => renderTemplate`${renderSlot($$result, $$slots["head"])}`,
		"body": ($$result) => renderTemplate`${renderSlot($$result, $$slots["product_stock_overview"])}`
	})}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/layouts/ProductStockPageLayout.astro", void 0);
// src/lib/utils/product_stock_cards/product_stock_cards.ts
var productStockCards = [
	{
		id: "opening_stock",
		stock_card_title: "Opening stock",
		value: "100"
	},
	{
		id: "current_stock",
		stock_card_title: "Current stock",
		value: "100"
	},
	{
		id: "minimum_stock",
		stock_card_title: "Minimum stock",
		value: "100"
	},
	{
		id: "product_purchase_price",
		stock_card_title: "Product purchase price",
		value: "100"
	},
	{
		id: "product_sales_price",
		stock_card_title: "Product sales price",
		value: "100"
	},
	{
		id: "amount_sold",
		stock_card_title: "Amount sold",
		value: "100"
	},
	{
		id: "earnings",
		stock_card_title: "Earnings",
		value: "100"
	}
];
// src/components/cards/ProductStockOverviewCard.astro
createAstro("https://astro.build");
var $$ProductStockOverviewCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ProductStockOverviewCard;
	const { class: className, id, value, stock_card_title, ...rest } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Card", $$Card, {
		"class": `grid place-content-center relative text-center bg-(--primary-color) shadow-md h-[190px] w-full ${className ?? ""}`,
		"id": id,
		"data-stock-card-title": stock_card_title,
		"data-stock-card-value": value
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="flex flex-col gap-4">${renderSlot($$result, $$slots["stock_card_title"])}${renderSlot($$result, $$slots["stock_card_number"])}</div>` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/cards/ProductStockOverviewCard.astro", void 0);
// src/components/containers/ProductStockCardsContainer.astro
createAstro("https://astro.build");
var $$ProductStockCardsContainer = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ProductStockCardsContainer;
	const { class: className, id, href, cards = [] } = Astro.props;
	return renderTemplate`${renderComponent($$result, "BaseContainer", $$BaseContainer, {
		"id": id,
		"class": className
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="grid w-full grid-cols-[repeat(auto-fit,minmax(min(100%,18rem),1fr))] gap-4 px-2 py-4">${cards && cards.length > 0 ? cards.map((card) => renderTemplate`${renderComponent($$result, "ProductStockOverviewCard", $$ProductStockOverviewCard, {}, {
		"stock_card_title": ($$result) => renderTemplate`${renderComponent($$result, "Heading", $$Heading, {
			"size": "xl",
			"as": "h3",
			"variant": "overview_card_heading",
			"slot": "stock_card_title"
		}, { "default": ($$result) => renderTemplate`${card.stock_card_title}` })}`,
		"stock_card_number": ($$result) => renderTemplate`${renderComponent($$result, "Heading", $$Heading, {
			"id": card.id,
			"size": "xl",
			"as": "h4",
			"variant": "overview_card_sub_heading",
			"slot": "stock_card_number"
		}, { "default": ($$result) => renderTemplate`${card.value}` })}`
	})}`) : ""}</div>` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/containers/ProductStockCardsContainer.astro", void 0);
// src/components/forms/UpdateProductStockForm.astro
createAstro("https://astro.build");
var $$UpdateProductStockForm = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$UpdateProductStockForm;
	const { id, class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<form${addAttribute(id, "id")}${addAttribute(`update-product-stock-form flex h-full w-full flex-1 flex-col ${className ?? ""}`, "class")}${spreadAttributes(rest)} novalidate autocomplete="off" method="POST" enctype="multipart/form-data"><input type="hidden" name="product_id" id="product_id_input">${renderComponent($$result, "Heading", $$Heading, {
		"variant": "form_heading",
		"size": "2xl",
		"as": "h4"
	}, { "default": ($$result) => renderTemplate`
    Update <span data-product-heading></span> Stock
  ` })}<div class="inputs-wrapper mt-4 flex w-full flex-col gap-4"><div class="grid w-full grid-cols-1 gap-4 md:grid-cols-2"><div class="flex flex-col">${renderComponent($$result, "Label", label_default, {
		"for": "opening_stock_input",
		"class": "mb-1 text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
          Opening Stock
        ` })}${renderComponent($$result, "Input", $$Input, {
		"id": "opening_stock_input",
		"name": "opening_stock_amount",
		"type": "number",
		"placeholder": "Opening stock",
		"variant": "default_input"
	})}</div><div class="flex flex-col">${renderComponent($$result, "Label", label_default, {
		"for": "current_stock_input",
		"class": "mb-1 text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
          Current Stock
        ` })}${renderComponent($$result, "Input", $$Input, {
		"id": "current_stock_input",
		"name": "current_stock_amount",
		"type": "number",
		"placeholder": "Current stock",
		"variant": "default_input"
	})}</div></div><div class="flex flex-col">${renderComponent($$result, "Label", label_default, {
		"for": "quantity_sold_input",
		"class": "mb-1 text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
        Quantity Sold
      ` })}${renderComponent($$result, "Input", $$Input, {
		"id": "quantity_sold_input",
		"name": "quantity_sold",
		"type": "number",
		"placeholder": "Quantity sold",
		"variant": "default_input"
	})}</div><div class="flex flex-col">${renderComponent($$result, "Label", label_default, {
		"for": "minimum_stock_input",
		"class": "mb-1 text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
        Minimum Stock
      ` })}${renderComponent($$result, "Input", $$Input, {
		"id": "minimum_stock_input",
		"name": "minimum_stock_amount",
		"type": "number",
		"placeholder": "Minimum stock",
		"variant": "default_input"
	})}</div><div class="grid w-full grid-cols-1 gap-4 md:grid-cols-2"><div class="flex flex-col">${renderComponent($$result, "Label", label_default, {
		"for": "product_purchase_price_input",
		"class": "mb-1 text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
          Product Purchase Price
        ` })}${renderComponent($$result, "Input", $$Input, {
		"id": "product_purchase_price_input",
		"name": "product_purchase_price",
		"type": "number",
		"placeholder": "Product purchase price",
		"variant": "default_input"
	})}</div><div class="flex flex-col">${renderComponent($$result, "Label", label_default, {
		"for": "product_sales_price_input",
		"class": "mb-1 text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
          Product Sales Price
        ` })}${renderComponent($$result, "Input", $$Input, {
		"id": "product_sales_price_input",
		"name": "product_sales_price",
		"type": "number",
		"placeholder": "Product sales price",
		"variant": "default_input"
	})}</div></div><div class="flex flex-col">${renderComponent($$result, "Label", label_default, {
		"for": "product_name_input",
		"class": "mb-1 text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
        Product name
      ` })}${renderComponent($$result, "Input", $$Input, {
		"id": "product_name_input",
		"name": "product_item_name",
		"type": "text",
		"placeholder": "Product name",
		"variant": "default_input"
	})}</div><div class="flex flex-col">${renderComponent($$result, "Label", label_default, {
		"for": "product_image_input",
		"class": "mb-1 text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
        Upload Product Image
      ` })}${renderComponent($$result, "Dropzone", $$Dropzone, {
		"class": "mb-5 h-[100px] border-2 border-(--tertiary-color) md:h-[200px]",
		"name": "product_image"
	})}</div></div>${renderComponent($$result, "SubmitButton", $$SubmitButton, { "variant": "submit_button" }, { "default": ($$result) => renderTemplate`Update Product` })}</form>${renderScript($$result, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/forms/UpdateProductStockForm.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/forms/UpdateProductStockForm.astro", void 0);
// src/components/dialogs/EditProductStockDialog.astro
var $$EditProductStockDialog = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Dialog", $$Dialog, { "id": "update_product_stock_dialog" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogContent", $$DialogContent, { "variant": "default" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogCloseXButton", $$DialogCloseXButton, { "variant": "close_x_button" })}${renderComponent($$result, "UpdateProductStockForm", $$UpdateProductStockForm, {})}` })}` })}${renderScript($$result, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/dialogs/EditProductStockDialog.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/dialogs/EditProductStockDialog.astro", void 0);
// src/components/dialogs/DeleteProductDialog.astro
var $$DeleteProductDialog = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Dialog", $$Dialog, { "id": "delete_product_dialog" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogContent", $$DialogContent, { "variant": "default" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogCloseXButton", $$DialogCloseXButton, {})}${renderComponent($$result, "Heading", $$Heading, {
		"as": "h3",
		"size": "xl",
		"variant": "form_heading"
	}, { "default": ($$result) => renderTemplate`
      Delete ${maybeRenderHead($$result)}<span data-product-name-heading></span>` })}${renderComponent($$result, "Paragraph", $$Paragraph, {
		"size": "base",
		"variant": "confirm_dialog_text"
	}, { "default": ($$result) => renderTemplate`
      Are you sure you want to delete <span data-product-name-text></span>? This
      cannot be undone!
    ` })}<div class="action-buttons-container mt-10 flex justify-center gap-4">${renderComponent($$result, "DialogClose", $$DialogClose, { "asChild": true }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"class": "w-full uppercase font-semibold",
		"variant": "button_secondary"
	}, { "default": ($$result) => renderTemplate`
          Cancel
        ` })}` })}${renderComponent($$result, "Button", $$Button, {
		"class": "w-full uppercase font-semibold",
		"id": "confirm_delete_product_button",
		"variant": "button_secondary",
		"data-id": ""
	}, { "default": ($$result) => renderTemplate`
        Delete
      ` })}</div>` })}` })}${renderScript($$result, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/dialogs/DeleteProductDialog.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/dialogs/DeleteProductDialog.astro", void 0);
// src/pages/products/[category]/[slug].astro
var _slug__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Slug,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://astro.build");
var $$Slug = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Slug;
	const { category, slug } = Astro.params;
	const product = (await getProducts()).find((product) => {
		return product.product_category?.toLowerCase() === category?.toLowerCase() && product.slug === slug;
	});
	const cards = product?.stock ? productStockCards.map((card) => ({
		...card,
		value: product.stock[card.id]
	})) : [];
	console.log("Product: ", product);
	if (!product) return Astro.redirect("/products");
	return renderTemplate`${renderComponent($$result, "ProductStockPageLayout", $$ProductStockPageLayout, { "title": product?.product_item_name }, {
		"default": ($$result) => renderTemplate`${renderComponent($$result, "EditProductStockDialog", $$EditProductStockDialog, {})}${renderComponent($$result, "DeleteProductDialog", $$DeleteProductDialog, {})}`,
		"head": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="flex items-center gap-3 w-full"><img${addAttribute(product?.product_item_image, "src")} class="rounded-full h-[65px] w-[65px] object-cover"><div class="flex-1">${renderComponent($$result, "Heading", $$Heading, {
			"as": "h3",
			"size": "xl",
			"variant": "product_stock_page_heading"
		}, { "default": ($$result) => renderTemplate`${product?.product_item_name}` })}<div class="flex items-center justify-between w-full"><div class="product-action-buttons-container flex items-center gap-3">${renderComponent($$result, "DialogTrigger", $$DialogTrigger, {
			"targetId": "update_product_stock_dialog",
			"asChild": true
		}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Button", $$Button, {
			"size": "edit_button_sm",
			"variant": "edit_button",
			"id": "edit_product_stock_button",
			"data-product-id": product?.id,
			"data-product-item-name": product?.product_item_name,
			"data-current-stock": product?.stock?.current_stock,
			"data-opening-stock": product?.stock?.opening_stock,
			"data-minimum-stock": product?.stock?.minimum_stock,
			"data-product-purchase-price": product?.stock?.product_purchase_price,
			"data-product-sales-price": product?.stock?.product_sales_price,
			"data-current-product-item-name": product?.product_item_name
		}, { "default": ($$result) => renderTemplate`${`Edit ${product?.product_item_name?.toLowerCase()}`}` })}` })}${renderComponent($$result, "DialogTrigger", $$DialogTrigger, {
			"targetId": "delete_product_dialog",
			"asChild": true
		}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Button", $$Button, {
			"id": "delete_product_button",
			"size": "delete_button_sm",
			"variant": "edit_button",
			"data-product-id": product?.id,
			"data-product-name": product?.product_item_name
		}, { "default": ($$result) => renderTemplate`${`Delete ${product?.product_item_name?.toLowerCase()}`}` })}` })}</div>${renderComponent($$result, "GlobalBackButton", $$GlobalBackButton, {
			"class": "hidden md:flex",
			"as": "a",
			"href": `/products/${product?.product_category?.toLowerCase()}`
		}, { "default": ($$result) => renderTemplate`${`${product?.product_category?.toLowerCase()}`}` })}</div></div></div>`,
		"product_stock_overview": ($$result) => renderTemplate`<div class="mt-12 flex flex-col gap-2"><div class="flex items-center justify-between gap-2 mx-2">${renderComponent($$result, "Heading", $$Heading, {
			"as": "h3",
			"size": "xl",
			"variant": "product_stock_page_heading"
		}, { "default": ($$result) => renderTemplate`
        Overview
      ` })}<div class="flex md:hidden">${renderComponent($$result, "GlobalBackButton", $$GlobalBackButton, {
			"as": "a",
			"href": `/products/${product?.product_category?.toLowerCase()}`
		}, { "default": ($$result) => renderTemplate`${`${product?.product_category?.toLowerCase()}`}` })}</div></div>${renderComponent($$result, "ProductStockCardsContainer", $$ProductStockCardsContainer, { "cards": cards })}</div>`
	})}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/pages/products/[category]/[slug].astro", void 0);
var $$file = "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/pages/products/[category]/[slug].astro";
var $$url = "/products/[category]/[slug]";
// \0virtual:astro:page:src/pages/products/[category]/[slug]@_@astro
var page = () => _slug__exports;
export { page };
