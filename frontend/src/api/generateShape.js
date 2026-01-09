import { GENERATE_SHAPE_URL } from "../utils/constants";

export async function generateShape(user_query) {
  const res = await fetch(GENERATE_SHAPE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_query })
  });

  return res.json();
}
