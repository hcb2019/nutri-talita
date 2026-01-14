import { coupons as mockCoupons } from "@/lib/data";
import { getCoupons } from "@/sanity/lib/queries";
import { CouponGridContent } from "./CouponGridContent";

export async function CouponGrid() {
  const coupons = await getCoupons().catch(() => null) || [];
  const displayCoupons = coupons.length > 0 ? coupons : mockCoupons;

  return <CouponGridContent coupons={displayCoupons} />;
}
