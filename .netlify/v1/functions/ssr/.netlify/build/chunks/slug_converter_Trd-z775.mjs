// src/lib/utils/converters/slug_converter.ts
var slugConverter = (value) => {
	return value.toLowerCase().trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
};
var slugifyUserName = (slug) => {
	return slug.toLowerCase().trim().replace(/\s+/g, "-");
};
export { slugifyUserName as n, slugConverter as t };
