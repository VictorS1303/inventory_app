import { t as __exportAll } from "./rolldown-runtime_782esTHO.mjs";
import { i as deleteActiveUserSession, s as getActiveUserSession } from "./queries_Jf6ugn8N.mjs";
import { createHash } from "node:crypto";
// src/pages/apis/users/api-logout-user.ts
var api_logout_user_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var errorResponse = (error, status) => {
	return new Response(JSON.stringify({
		success: false,
		error
	}), {
		status,
		headers: { "Content-Type": "application/json" }
	});
};
var POST = async ({ cookies }) => {
	const activeCookie = cookies.get("user-session-token")?.value;
	if (!activeCookie) return errorResponse("No active cookie", 401);
	const cookie = activeCookie;
	const hashedCookie = createHash("sha256").update(cookie).digest("hex");
	if (!await getActiveUserSession(hashedCookie)) return errorResponse("No active session", 401);
	await deleteActiveUserSession(hashedCookie);
	cookies.delete("user-session-token", { path: "/" });
	return new Response(JSON.stringify({
		success: true,
		message: "User successfully logged out"
	}), {
		status: 200,
		headers: { "Content-Type": "application/json" }
	});
};
// \0virtual:astro:page:src/pages/apis/users/api-logout-user@_@ts
var page = () => api_logout_user_exports;
export { page };
