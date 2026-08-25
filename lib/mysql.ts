import { connect } from "@planetscale/database";

function required(name: "MYSQL_HOST" | "MYSQL_USERNAME" | "MYSQL_PASSWORD") {
  const value = process.env[name];
  if (!value) throw new Error("Database connection is not configured.");
  return value;
}

export function mysql() {
  return connect({ host: required("MYSQL_HOST"), username: required("MYSQL_USERNAME"), password: required("MYSQL_PASSWORD") });
}
