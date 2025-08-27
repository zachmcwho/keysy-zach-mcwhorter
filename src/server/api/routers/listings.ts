import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const listingsRouter = createTRPCRouter({
  list: publicProcedure.query(async ({ ctx }) => {
    // Fetch all listings from the database
    const listings = await ctx.db.listings.findMany();
    return listings;
  }),
});