import { z } from "zod";
import { router, publicProcedure } from "../trpc/trpc";
import { listByEquipment, create } from "../domain/maintenance/repository";
import { CreateMaintenanceSchema } from "../domain/maintenance/schema";
import type { D1Database } from "@cloudflare/workers-types";

export const maintenanceRouter = router({

    listByEquipment: publicProcedure
        .input(z.string())
        .query(({ ctx, input }) => {
            return listByEquipment(ctx.env.DB as D1Database, input);
        }),

    create: publicProcedure
        .input(CreateMaintenanceSchema)
        .mutation(({ ctx, input }) => {
            return create(ctx.env.DB as D1Database, input);
        }),
});
