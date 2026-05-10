import type { Config, Context } from "@netlify/edge-functions";

export default async (req: Request, context: Context) => {
  const url = new URL(req.url);
  return new Response(null, {
    status: 303,
    headers: {
      Location: url.pathname || "/",
    },
  });
};

export const config: Config = {
  path: "/*",
  method: ["POST", "PUT"],
};
