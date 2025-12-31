import { z } from "zod";
import { router, publicProcedure } from "../trpc/trpc";
import {
    create,
    getById,
    list,
    updateStatus,
} from "../domain/equipment/repository";
import { CreateEquipmentSchema, UpdateEquipmentInputSchema } from "../domain/equipment/schema";

export const equipmentRouter = router({
    list: publicProcedure
        .query(({ ctx }) => {
            return list(ctx.env.DB);
        }),

    getById: publicProcedure
        .input(z.string())
        .query(({ ctx, input }) => {
            return getById(ctx.env.DB, input);
        }),

    create: publicProcedure
        .input(CreateEquipmentSchema)
        .mutation(({ ctx, input }) => {
            return create(ctx.env.DB, {
                name: input.name,
                category: input.category,
                notes: input.notes ?? null,
            });
        }),

    updateStatus: publicProcedure
        .input(UpdateEquipmentInputSchema)
        .mutation(({ ctx, input }) => {
            if (input.kind === "status") {
                return updateStatus(ctx.env.DB, input.id, input.status)
            }

            return {
                kind: "error",
                error: { kind: "NOT_IMPLEMENTED", message: "Not implemented" },
            } as const;
        })
});
