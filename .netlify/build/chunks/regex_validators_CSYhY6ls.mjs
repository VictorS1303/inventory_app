var REGEX_USER_FIRST_NAME = new RegExp(`^.{2,50}$`);
var validateUserFirstNameRegex = (value) => {
	if (!value || value.trim() === "") return "First name is required";
	if (!REGEX_USER_FIRST_NAME.test(value.trim())) return `First name must be between 2 and 50 characters.`;
	return null;
};
var REGEX_USER_LAST_NAME = new RegExp(`^.{2,50}$`);
var validateUserLastNameRegex = (value) => {
	if (!value || value.trim() === "") return "Last name is required";
	if (!REGEX_USER_LAST_NAME.test(value.trim())) return `Last name must be between 2 and 50 characters.`;
	return null;
};
var REGEX_USER_NAME = new RegExp(`^.{2,50}$`);
var validateUserNameRegex = (value) => {
	if (!value || value.trim() === "") return "Username is required";
	if (!REGEX_USER_NAME.test(value.trim())) return `Username must be between 2 and 50 characters long.`;
	return null;
};
var validateRepeatUserNameRegex = (newUserName, repeatNewUserName) => {
	if (!newUserName || !repeatNewUserName || repeatNewUserName.trim() === "") return "Usernames required";
	if (newUserName !== repeatNewUserName) return "Usernames do not match";
	return null;
};
var REGEX_USER_EMAIL = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
var validateUserEmailRegex = (value) => {
	if (!value || value.trim() === "") return "Invalid email address";
	if (!REGEX_USER_EMAIL.test(value.trim())) return "Invalid email address";
	return null;
};
var validateUserEmailRepeatRegex = (value, email) => {
	if (!value || value === "") return "E-mail confirmation is required";
	if (value !== email) return "E-mails do not match";
	return null;
};
var validateUserLoginRegex = (value) => {
	const trimmedValue = value.trim();
	if (!trimmedValue) return "Username or email is required";
	if (trimmedValue.length > 100) return "Username or email is too long";
	return null;
};
var validateUserExistsRegex = (isUserExisting) => {
	if (isUserExisting) return "A user with this username or email already exists";
	return null;
};
var REGEX_USER_PASSWORD = new RegExp(`^.{8,30}$`);
var validateUserPasswordRegex = (value) => {
	if (!value || value === "") return "Password is required";
	if (!REGEX_USER_PASSWORD.test(value)) return `Password must be between 8 and 30 characters.`;
	return null;
};
var validateUserRepeatPasswordRegex = (value, password) => {
	if (!value || value === "") return "Password confirmation is required";
	if (value !== password) return "Passwords do not match";
	return null;
};
var validateUserLoginPasswordRegex = (value) => {
	if (!value || value === "") return "Password is required";
	return null;
};
var IMAGE_EXTENSIONS = {
	"image/jpeg": ".jpg",
	"image/png": ".png",
	"image/webp": ".webp"
};
var validateImageRegex = (file) => {
	if (!file || file.size === 0) return "Picture is required";
	if (!file.type.startsWith("image/")) return "File must be an image";
	if (!Object.keys(IMAGE_EXTENSIONS).includes(file.type)) {
		console.log("Image MIME type:", file.type);
		console.log("Allowed MIME types:", Object.keys(IMAGE_EXTENSIONS));
		return `Image must be of either type ${Object.values(IMAGE_EXTENSIONS).map((extension) => extension.replace(".", "").toUpperCase()).join(", ")}`;
	}
	if (file.size > 5242880) return `Image cannot be larger than 5MB`;
	return null;
};
var PHONE_NUMBER_REGEX = /^(?:\+220\s?)?\d{3}[\s-]?\d{4}$/;
var validateUserPhoneNumberRegex = (value) => {
	if (!value || value.trim() === "") return "Phone number is required";
	if (!PHONE_NUMBER_REGEX.test(value.trim())) return "Please enter a valid Gambian phone number";
	return null;
};
var REGEX_PRODUCT_NAME = new RegExp(`^.{2,30}$`);
var validateProductNameRegex = (value) => {
	if (!value || value.trim() === "") return "Product name is required";
	if (!REGEX_PRODUCT_NAME.test(value.trim())) return `Product name must be between 2 and 30 characters.`;
	return null;
};
var validateProductCategoryRegex = (value) => {
	if (!value || value.trim() === "") return "Product category is required";
	return null;
};
var validateProductMinimumStockAmountRegex = (value) => {
	if (!value || value.trim() === "") return "Minimum stock amount is required";
	if (!Number.isInteger(Number(value.trim())) || Number(value.trim()) < 0) return `Minimum stock amount must be a whole number of at least 0.`;
	return null;
};
var validateProductOpeningStockAmountRegex = (value) => {
	if (!value || value.trim() === "") return "Opening stock amount is required";
	if (!Number.isInteger(Number(value.trim())) || Number(value.trim()) < 0) return `Opening stock amount must be a whole number of at least 0.`;
	return null;
};
var validateProductCurrentStockAmountRegex = (value) => {
	if (!value || value.trim() === "") return "Current stock amount is required";
	if (!Number.isInteger(Number(value.trim())) || Number(value.trim()) < 0) return `Current stock amount must be a whole number of at least 0.`;
	return null;
};
var validateSaleQuantityRegex = (value) => {
	if (!value || value.trim() === "") return "Sale quantity is required";
	const quantity = Number(value.trim());
	if (!Number.isInteger(quantity) || quantity < 1) return "Sale quantity must be a positive integer";
	return null;
};
var PRODUCT_PURCHASE_PRICE_MIN = .01;
var validateProductPurchasePriceRegex = (value) => {
	if (!value || value.trim() === "") return "Product purchase price is required";
	const price = Number(value.trim());
	if (!Number.isFinite(price) || price < .01 || !/^\d+(\.\d{1,2})?$/.test(value.trim())) return `Product purchase price must be at least $ ${PRODUCT_PURCHASE_PRICE_MIN} and have no more than two decimal places.`;
	return null;
};
var PRODUCT_SALES_PRICE_MIN = .01;
var validateProductSalesPriceRegex = (value) => {
	if (!value || value.trim() === "") return "Product sales price is required";
	const price = Number(value.trim());
	if (!Number.isFinite(price) || price < .01 || !/^\d+(\.\d{1,2})?$/.test(value.trim())) return `Product sales price must be at least $ ${PRODUCT_SALES_PRICE_MIN} and have no more than two decimal places.`;
	return null;
};
export { validateUserRepeatPasswordRegex as C, validateUserPhoneNumberRegex as S, validateUserLastNameRegex as _, validateProductCurrentStockAmountRegex as a, validateUserNameRegex as b, validateProductOpeningStockAmountRegex as c, validateRepeatUserNameRegex as d, validateSaleQuantityRegex as f, validateUserFirstNameRegex as g, validateUserExistsRegex as h, validateProductCategoryRegex as i, validateProductPurchasePriceRegex as l, validateUserEmailRepeatRegex as m, PRODUCT_SALES_PRICE_MIN as n, validateProductMinimumStockAmountRegex as o, validateUserEmailRegex as p, validateImageRegex as r, validateProductNameRegex as s, PRODUCT_PURCHASE_PRICE_MIN as t, validateProductSalesPriceRegex as u, validateUserLoginPasswordRegex as v, validateUserPasswordRegex as x, validateUserLoginRegex as y };
