import { router } from '../trpc/trpc';
import { equipmentRouter } from './equipment.router';
import { maintenanceRouter } from './maintenance.router';

export const appRouter = router({
  equipment: equipmentRouter,
  maintenance: maintenanceRouter,
});

export type AppRouter = typeof appRouter;
