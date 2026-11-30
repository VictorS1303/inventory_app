import { U as defineMiddleware, t as sequence } from "./chunks/sequence_DOmIWfwU.mjs";
import { S as validateSessionResult } from "./chunks/queries_rQzUYpaZ.mjs";
import { createHash } from "node:crypto";
// src/lib/utils/route_protectors/route_protector.ts
var isProtectedRoute = (pathname) => {
	return ![
		"/",
		"/register-user",
		"/forgot-password"
	].includes(pathname) && !pathname.startsWith("/apis/");
};
// src/middleware.ts
var onRequest$1 = defineMiddleware(async (context, next) => {
	const sessionToken = context.cookies.get("user-session-token")?.value;
	context.locals.user = null;
	if (sessionToken) {
		const hashedSessionToken = createHash("sha256").update(sessionToken).digest("hex");
		const authenticatedUser = await validateSessionResult(hashedSessionToken);
		if (!authenticatedUser) {
			context.cookies.delete("user-session-token", { path: "/" });
			console.log("Logout cookie deletion executed");
		} else context.locals.user = authenticatedUser;
	}
	const pathname = context.url.pathname;
	const authenticatedUser = context.locals.user;
	if (authenticatedUser && (pathname === "/" || pathname === "/forgot-password" || pathname === "/register-user")) return context.redirect("/dashboard");
	if (!authenticatedUser && isProtectedRoute(pathname)) return context.redirect("/");
	return next();
});
// \0virtual:astro:middleware
var onRequest = sequence(onRequest$1);
export { onRequest };
