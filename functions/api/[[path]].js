/** Everything under /api goes to the API's own Worker, which has no public address. */
export const onRequest = ({ request, env }) => env.API.fetch(request);
