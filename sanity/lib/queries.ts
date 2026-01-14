import { client } from "./client";

export async function getProfile() {
  const query = `*[_type == "profile"][0]`;
  return await client.fetch(query);
}

export async function getCoupons() {
  const query = `*[_type == "coupon" && isActive == true] | order(brand asc)`;
  return await client.fetch(query, {}, { cache: 'no-store' });
}
