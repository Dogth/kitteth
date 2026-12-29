export default {
	fetch(request) {
		const url = new URL(request.url);

		if (url.pathname.startsWith("/mew/")) {
			return Response.json({
				name: "mew-mew",
			});
		}
		return new Response(null, { status: 404 });
	},
} satisfies ExportedHandler<Env>;
