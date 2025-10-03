import { Request } from "express";

import config from "./config";

export function add(a: number, b: number): number {
  return a + b;
}

export default function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;

  if (error && typeof error === "object" && "messsage" in error) {
    return String(error.messsage);
  }

  if (typeof error === "string") return error;

  return "An error occured.";
}

// export function getPaginationParameters(req: Request) {
//   const page = parseInt(req.query.page as string, 10);
//   const perPage = parseInt(req.query.perPage as string, 10);

//   const validPage = isNaN(page) || page < 1 ? 1 : page;
//   const validPerPage =
//     isNaN(perPage) || perPage < 1 ? config.defaultPageSize : perPage;

//   const limit = validPerPage;
//   const offset = (validPage - 1) * validPerPage;

//   return {
//     page: validPage,
//     perPage: validPerPage,
//     limit,
//     offset,
//   };
// }

export function encodeBase64(input: string) {
  return Buffer.from(input).toString("base64");
}

export function decodeBase64(input: string) {
  return Buffer.from(input, "base64").toString("utf-8");
}

export function getPaginationParameters(req: Request) {
  const perPage = parseInt(req.query.perPage as string, 10);
  const limit =
    isNaN(perPage) || perPage < 1 ? config.defaultPageSize : perPage;
  const nextCursor = req.query.nextCursor as string | undefined;
  const prevCursor = req.query.prevCursor as string | undefined;

  return {
    limit,
    nextCursor: nextCursor ? decodeBase64(nextCursor) : undefined,
    prevCursor: prevCursor ? decodeBase64(prevCursor) : undefined,
  };
}
