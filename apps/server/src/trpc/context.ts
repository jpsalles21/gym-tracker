import type { FetchCreateContextFnOptions } from '@trpc/server/adapters/fetch';

export type Env = {
  DB: D1Database;
};

export const createContext = async (
  opts: FetchCreateContextFnOptions & { env: Env }
) => {
  const { req, resHeaders, env } = opts;

  return {
    req,
    resHeaders,
    env,
    db: env.DB,
  };
};

export type Context = Awaited<ReturnType<typeof createContext>>;
