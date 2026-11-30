import { m as maybeRenderHead, o as renderComponent, p as renderTemplate, s as Fragment, t as spreadAttributes, u as renderSlot, y as addAttribute } from "./server_C5rgh8w6.mjs";
import { a as $$Paragraph, c as $$DialogTrigger, d as $$Dialog, h as createComponent, l as $$DialogContent, m as renderScript, o as $$DialogCloseXButton, p as $$Heading, s as $$Button, u as $$DialogClose } from "./Layout_ztpL6R28.mjs";
import { t as createAstro } from "./compiler_DZMPmd6V.mjs";
import "./regex_validators_CSYhY6ls.mjs";
import { n as $$BaseContainer, t as $$Card } from "./card_D3JS1U8V.mjs";
import { t as $$Input } from "./input_B66B2h1s.mjs";
import { n as label_default, t as $$SubmitButton } from "./SubmitButton_BHggpweA.mjs";
import { t as $$Dropzone } from "./dropzone_DE0mFE7X.mjs";
import { a as $$ComboboxGroup, c as $$Combobox, i as $$ComboboxGroupLabel, n as $$ComboboxItem, o as $$ComboboxEmpty, r as $$ComboboxInput, s as $$ComboboxContent, t as $$ComboboxSeparator } from "./combobox_DLfn2qZP.mjs";
import { t as $$CharacterCounter } from "./CharacterCounter_CcNQa-gL.mjs";
// src/components/filters/ProductsFilter.astro
createAstro("https://astro.build");
var $$ProductsFilter = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ProductsFilter;
	const { productNames, containerId, inputId, class: className } = Astro.props;
	const groupedProducts = [...new Set(productNames.filter((product) => !!product))].sort((a, b) => a.localeCompare(b, "en")).reduce((acc, product) => {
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
		"placeholder": "Search product",
		"variant": "user_filter_select"
	})}${renderComponent($$result, "ComboboxContent", $$ComboboxContent, { "class": "border-0" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ComboboxEmpty", $$ComboboxEmpty, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Paragraph", $$Paragraph, {}, { "default": ($$result) => renderTemplate`No products` })}` })}${renderComponent($$result, "ComboboxItem", $$ComboboxItem, {
		"class": "cursor-pointer",
		"value": "all",
		"disabled": true
	}, { "default": ($$result) => renderTemplate`
        Select a product
      ` })}${letters.map((letter, index) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${index > 0 && renderTemplate`${renderComponent($$result, "ComboboxSeparator", $$ComboboxSeparator, {})}`}${renderComponent($$result, "ComboboxGroup", $$ComboboxGroup, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ComboboxGroupLabel", $$ComboboxGroupLabel, { "class": "font-bold text-md text-gray-400" }, { "default": ($$result) => renderTemplate`${letter}` })}${groupedProducts[letter].map((product) => renderTemplate`${renderComponent($$result, "ComboboxItem", $$ComboboxItem, {
		"class": "cursor-pointer",
		"value": product.toLowerCase()
	}, { "default": ($$result) => renderTemplate`${product}` })}`)}` })}` })}`)}` })}` })}</div>${renderScript($$result, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/filters/ProductsFilter.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/filters/ProductsFilter.astro", void 0);
// src/components/cards/ProductOverviewCard.astro
createAstro("https://astro.build");
var $$ProductOverviewCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ProductOverviewCard;
	const { id, className, slug, product_item_image, product_item_name, product_type, product_category, buttons, ...rest } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Card", $$Card, {
		"class": `grid place-content-center relative bg-(--primary-color) shadow-md h-[190px] w-full ${className ?? ""}`,
		"id": id,
		"data-product-card": true,
		"data-product-name": product_type,
		...rest
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<a${addAttribute(`/products/${product_category}`, "href")}${addAttribute(`View ${product_item_name}`, "aria-label")} class="absolute inset-0 z-0 rounded-xl"></a><div class="absolute top-[16px] left-[16px] right-[16px] z-[1000] pointer-events-none"><div class="flex justify-between w-full">${renderSlot($$result, $$slots["product_image"])}<div>${renderSlot($$result, $$slots["product_action_buttons"])}</div></div></div><div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col gap-1">${renderSlot($$result, $$slots["product_card_product_name"])}</div>` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/cards/ProductOverviewCard.astro", void 0);
// src/components/containers/ProductsOverviewCardsContainer.astro
createAstro("https://astro.build");
var $$ProductsOverviewCardsContainer = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ProductsOverviewCardsContainer;
	const { class: className, id, cards = [] } = Astro.props;
	return renderTemplate`${renderComponent($$result, "BaseContainer", $$BaseContainer, {
		"id": id,
		"class": className
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="grid w-full grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] justify-start gap-4 px-2 py-4">${cards && cards.length > 0 ? cards.map((card) => renderTemplate`${renderComponent($$result, "ProductOverviewCard", $$ProductOverviewCard, {
		"id": card.id,
		"product_category": card.product_category_name.toLowerCase(),
		"product_item_name": card.product_category_name,
		"product_type": card.product_category_name
	}, {
		"product_image": ($$result) => renderTemplate`<img${addAttribute(card.product_category_image || "/images/default-product-category.jpg", "src")}${addAttribute(card.product_category_name, "alt")} class="h-[40px] w-[40px] rounded-full object-cover">`,
		"product_card_product_name": ($$result) => renderTemplate`${renderComponent($$result, "Heading", $$Heading, {
			"size": "2xl",
			"as": "h3",
			"class": "text-(--secondary-color)",
			"variant": "overview_card_heading",
			"slot": "product_card_product_name"
		}, { "default": ($$result) => renderTemplate`${card.product_category_name}` })}`
	})}`) : ""}</div>` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/containers/ProductsOverviewCardsContainer.astro", void 0);
// src/components/forms/UpdateProductCategoryCardForm.astro
createAstro("https://astro.build");
var $$UpdateProductCategoryCardForm = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$UpdateProductCategoryCardForm;
	const { id, class: className, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<form${addAttribute(id, "id")}${addAttribute(`update-product-category-form flex h-full w-full flex-1 flex-col ${className ?? ""}`, "class")}${spreadAttributes(rest)} novalidate autocomplete="off">${renderComponent($$result, "Heading", $$Heading, {
		"variant": "form_heading",
		"size": "2xl",
		"as": "h4"
	}, { "default": ($$result) => renderTemplate`
    Update Category Card
  ` })}<div class="inputs-wrapper mt-4 flex w-full flex-col gap-4"><div class="flex flex-col">${renderComponent($$result, "Label", label_default, {
		"for": "opening_stock_amount_input",
		"class": "mb-1 text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
            Product Category Name
        ` })}${renderComponent($$result, "Input", $$Input, {
		"id": "product_category_name",
		"name": "product_category_name",
		"type": "text",
		"placeholder": "Product category name",
		"variant": "default_input"
	})}</div><div class="flex flex-col">${renderComponent($$result, "Label", label_default, {
		"for": "password_input",
		"class": "mb-1 text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
            Upload product image
        ` })}${renderComponent($$result, "Dropzone", $$Dropzone, { "class": "mb-5 h-[100px] border-2 border-(--tertiary-color) md:h-[200px]" })}</div></div>${renderComponent($$result, "SubmitButton", $$SubmitButton, { "variant": "submit_button" }, { "default": ($$result) => renderTemplate`
    Update Category Card
  ` })}</form>${renderScript($$result, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/forms/UpdateProductCategoryCardForm.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/forms/UpdateProductCategoryCardForm.astro", void 0);
// src/components/dialogs/EditProductOverviewCardDialog.astro
var $$EditProductOverviewCardDialog = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Dialog", $$Dialog, { "id": "edit_product" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogContent", $$DialogContent, { "variant": "default" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogCloseXButton", $$DialogCloseXButton, { "variant": "close_x_button" })}${renderComponent($$result, "UpdateProductCategoryCardForm", $$UpdateProductCategoryCardForm, {})}` })}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/dialogs/EditProductOverviewCardDialog.astro", void 0);
// src/components/dialogs/ConfirmDeleteProductCategoryDialog.astro
var $$ConfirmDeleteProductCategoryDialog = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Dialog", $$Dialog, { "id": "delete_product_category" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogContent", $$DialogContent, { "variant": "default" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogCloseXButton", $$DialogCloseXButton, {})}${renderComponent($$result, "Heading", $$Heading, {
		"as": "h3",
		"size": "xl",
		"variant": "form_heading"
	}, { "default": ($$result) => renderTemplate`
      Delete ${maybeRenderHead($$result)}<span data-product-category-heading></span>` })}${renderComponent($$result, "Paragraph", $$Paragraph, {
		"size": "base",
		"variant": "confirm_dialog_text"
	}, { "default": ($$result) => renderTemplate`
      Are you sure you want to delete this category containing the following products?
      This cannot be undone!
    ` })}<div class="mt-4">${renderComponent($$result, "Heading", $$Heading, {
		"as": "h4",
		"class": "uppercase text-(--secondary-color) font-semibold",
		"size": "sm"
	}, { "default": ($$result) => renderTemplate`Products` })}<ul class="mx-8 text-md" data-related-products-list></ul></div><div class="action-buttons-container mt-10 flex justify-center gap-4">${renderComponent($$result, "DialogClose", $$DialogClose, { "asChild": true }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"class": "w-full uppercase font-semibold",
		"variant": "button_secondary"
	}, { "default": ($$result) => renderTemplate`
          Cancel
        ` })}` })}${renderComponent($$result, "Button", $$Button, {
		"class": "w-full uppercase font-semibold",
		"id": "confirm_delete_category_button",
		"variant": "button_secondary"
	}, { "default": ($$result) => renderTemplate`
        Delete
      ` })}</div>` })}` })}${renderScript($$result, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/dialogs/ConfirmDeleteProductCategoryDialog.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/dialogs/ConfirmDeleteProductCategoryDialog.astro", void 0);
// src/components/buttons/AddProductDialogButton.astro
createAstro("https://astro.build");
var $$AddProductDialogButton = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$AddProductDialogButton;
	const { id, className = "rounded-full shadow-md", icon = "fas fa-plus text-(--primary-color) text-[20px]" } = Astro.props;
	return renderTemplate`${renderComponent($$result, "DialogTrigger", $$DialogTrigger, {
		"targetId": "add_product_dialog",
		"asChild": true
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Button", $$Button, {
		"id": id,
		"class": "fixed bottom-6 right-6 h-[45px] w-[45px] bg-(--secondary-color) rounded-full",
		"size": "sm"
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<i${addAttribute(icon, "class")}></i>` })}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/buttons/AddProductDialogButton.astro", void 0);
// src/components/filters/ProductCategoriesFilter.astro
createAstro("https://astro.build");
var $$ProductCategoriesFilter = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ProductCategoriesFilter;
	const { productCategories = [], inputId, class: className } = Astro.props;
	const groupedCategories = productCategories.filter((category) => !!category.product_category_name).sort((a, b) => a.product_category_name.localeCompare(b.product_category_name, "en")).reduce((acc, category) => {
		const letter = category.product_category_name.charAt(0).toUpperCase();
		acc[letter] ??= [];
		acc[letter].push(category);
		return acc;
	}, {});
	const letters = Object.keys(groupedCategories).sort((a, b) => a.localeCompare(b, "en"));
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(["flex", className], "class:list")}>${renderComponent($$result, "Combobox", $$Combobox, {
		"filterMode": "startsWith",
		"locale": "en",
		"name": "product_category_id",
		"class": "author-filter-select-input w-full",
		"id": `${inputId}_root`
	}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ComboboxInput", $$ComboboxInput, {
		"id": inputId,
		"aria-label": "Product category",
		"placeholder": "Select a product category",
		"class": "border-2 border-(--tertiary-color) w-full",
		"required": true
	})}${renderComponent($$result, "ComboboxContent", $$ComboboxContent, { "class": "border-0" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ComboboxEmpty", $$ComboboxEmpty, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Paragraph", $$Paragraph, {}, { "default": ($$result) => renderTemplate`No categories found` })}` })}${letters.map((letter, index) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${index > 0 && renderTemplate`${renderComponent($$result, "ComboboxSeparator", $$ComboboxSeparator, {})}`}${renderComponent($$result, "ComboboxGroup", $$ComboboxGroup, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "ComboboxGroupLabel", $$ComboboxGroupLabel, { "class": "font-bold text-md text-gray-400" }, { "default": ($$result) => renderTemplate`${letter}` })}${groupedCategories[letter].map((category) => renderTemplate`${renderComponent($$result, "ComboboxItem", $$ComboboxItem, {
		"class": "cursor-pointer",
		"value": category.id
	}, { "default": ($$result) => renderTemplate`${category.product_category_name}` })}`)}` })}` })}`)}` })}` })}</div>`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/filters/ProductCategoriesFilter.astro", void 0);
// src/components/forms/AddProductForm.astro
createAstro("https://astro.build");
var $$AddProductForm = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$AddProductForm;
	const { id, class: className, productCategories, ...rest } = Astro.props;
	return renderTemplate`${maybeRenderHead($$result)}<form${addAttribute(id, "id")}${addAttribute(`add-product-form flex h-full w-full flex-1 flex-col ${className ?? ""}`, "class")}${spreadAttributes(rest)} novalidate autocomplete="off" method="POST" enctype="multipart/form-data">${renderComponent($$result, "Heading", $$Heading, {
		"variant": "form_heading",
		"size": "2xl",
		"as": "h4"
	}, { "default": ($$result) => renderTemplate`
    Add Product
  ` })}<div class="inputs-wrapper mt-4 flex w-full flex-col gap-4"><!-- Product name --><div class="flex flex-col"><div class="mb-1 flex items-center justify-between gap-2">${renderComponent($$result, "Label", label_default, {
		"for": "product_name_input",
		"class": "mb-1 text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
          Product name
        ` })}${renderComponent($$result, "CharacterCounter", $$CharacterCounter, {
		"targetInputId": "product_name_input",
		"maxLength": 30,
		"class": "text-xs leading-none"
	})}</div>${renderComponent($$result, "Input", $$Input, {
		"id": "product_name_input",
		"name": "product_item_name",
		"type": "text",
		"placeholder": "Product name",
		"variant": "default_input",
		"required": true
	})}</div><!-- Product category --><div class="flex flex-col">${renderComponent($$result, "Label", label_default, {
		"for": "product_category_input",
		"class": "mb-1 text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
        Product category
      ` })}${renderComponent($$result, "ProductCategoriesFilter", $$ProductCategoriesFilter, {
		"productCategories": productCategories,
		"inputId": "product_category_input",
		"class": "w-full"
	})}</div><!-- Opening stock --><div class="flex flex-col">${renderComponent($$result, "Label", label_default, {
		"for": "opening_stock_amount_input",
		"class": "mb-1 text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
        Opening stock amount
      ` })}${renderComponent($$result, "Input", $$Input, {
		"id": "opening_stock_amount_input",
		"name": "opening_stock_amount",
		"type": "number",
		"placeholder": "Opening stock amount",
		"variant": "default_input",
		"min": "1",
		"step": "1",
		"required": true
	})}</div><!-- Product prices --><div class="grid w-full grid-cols-[repeat(auto-fit,minmax(min(100%,18rem),1fr))] gap-4 px-2 py-4"><div class="flex flex-col">${renderComponent($$result, "Label", label_default, {
		"for": "product_purchase_price_input",
		"class": "mb-1 text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
          Unit purchase price
        ` })}${renderComponent($$result, "Input", $$Input, {
		"id": "product_purchase_price_input",
		"name": "product_purchase_price",
		"type": "number",
		"placeholder": "Unit purchase price",
		"min": "0.01",
		"step": "0.01",
		"variant": "default_input",
		"required": true
	})}</div><div class="flex flex-col">${renderComponent($$result, "Label", label_default, {
		"for": "product_sales_price_input",
		"class": "mb-1 text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
          Unit sales price
        ` })}${renderComponent($$result, "Input", $$Input, {
		"id": "product_sales_price_input",
		"name": "product_sales_price",
		"type": "number",
		"placeholder": "Unit sales price",
		"min": "0.01",
		"step": "0.01",
		"variant": "default_input",
		"required": true
	})}</div></div><!-- Product image --><div class="flex flex-col">${renderComponent($$result, "Label", label_default, {
		"for": "product_image_input",
		"class": "mb-1 text-sm leading-none text-(--secondary-color)"
	}, { "default": ($$result) => renderTemplate`
        Upload product image
      ` })}${renderComponent($$result, "Dropzone", $$Dropzone, {
		"class": "mb-5 h-[100px] border-2 border-(--tertiary-color) md:h-[200px]",
		"name": "product_image"
	})}</div></div>${renderComponent($$result, "SubmitButton", $$SubmitButton, {
		"id": "submit_product_button",
		"variant": "submit_button"
	}, { "default": ($$result) => renderTemplate`
    Add Product
  ` })}</form>${renderScript($$result, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/forms/AddProductForm.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/forms/AddProductForm.astro", void 0);
// src/components/dialogs/AddProductDialog.astro
createAstro("https://astro.build");
var $$AddProductDialog = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$AddProductDialog;
	const { productCategories } = Astro.props;
	return renderTemplate`${renderComponent($$result, "Dialog", $$Dialog, { "id": "add_product_dialog" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogContent", $$DialogContent, { "variant": "default" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "DialogCloseXButton", $$DialogCloseXButton, { "variant": "close_x_button" })}${renderComponent($$result, "AddProductForm", $$AddProductForm, { "productCategories": productCategories })}` })}` })}`;
}, "C:/Users/Victo/kea/web_development/second_semester/exam/inventory_app/src/components/dialogs/AddProductDialog.astro", void 0);
export { $$ProductsOverviewCardsContainer as a, $$EditProductOverviewCardDialog as i, $$AddProductDialogButton as n, $$ProductsFilter as o, $$ConfirmDeleteProductCategoryDialog as r, $$AddProductDialog as t };
