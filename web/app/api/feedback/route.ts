import { getFeedback, addFeedback } from "@/lib/feedback";

type SavedResult = {
  name: string;
  message: string;
  item: { id: number; name: string; message: string };
};

const store = new Map<string, SavedResult>();

function errorResponse(message: string, status: number) {
  return Response.json(
    { error: { code: "BAD_REQUEST", message } },
    { status }
  );
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const limitValue = searchParams.get("limit") ?? "10";
  const offsetValue = searchParams.get("offset") ?? "0";
  const afterValue = searchParams.get("after");

  if (afterValue !== null && searchParams.has("offset")) {
    return errorResponse(
      "Cannot use after and offset together.", 400
    );
  }

  if (
    !/^\d+$/.test(limitValue) ||
    !/^\d+$/.test(offsetValue) ||
    (afterValue !== null && !/^\d+$/.test(afterValue))
  ) {
    return errorResponse("Invalid pagination values.", 400);
  }

  const limit = Number(limitValue);
  const offset = Number(offsetValue);

  if (
    limit > 50 ||
    !Number.isSafeInteger(offset) ||
    (afterValue !== null &&
      (!Number.isSafeInteger(Number(afterValue)) ||
        Number(afterValue) <= 0))
  ) {
    return errorResponse("Invalid pagination values.", 400);
  }

  const items = await getFeedback();

  if (afterValue !== null) {
    const filtered = items
      .filter((item) => item.id > Number(afterValue))
      .sort((a, b) => a.id - b.id);

    const data = filtered.slice(0, limit);
    const hasMore = limit > 0 && filtered.length > limit;

    return Response.json({
      data,
      page: {
        limit,
        hasMore,
        nextCursor: hasMore
          ? data[data.length - 1].id
          : null,
      },
    });
  }

  items.sort((a, b) => b.id - a.id);

  const data = items.slice(offset, offset + limit);

  return Response.json({
    data,
    page: {
      limit,
      offset,
      hasMore: offset + limit < items.length,
    },
  });
}

export async function POST(request: Request) {
  let body;

  try {
    body = await request.json();
  } catch {
    return errorResponse("Malformed JSON.", 400);
  }

  const key = request.headers.get("Idempotency-Key");

  if (!key || !/^[\x21-\x7E]{1,100}$/.test(key)) {
    return errorResponse("Invalid Idempotency-Key.", 400);
  }

  if (
    !body ||
    typeof body.name !== "string" ||
    typeof body.message !== "string"
  ) {
    return errorResponse("Invalid name or message.", 422);
  }

  const name = body.name.trim();
  const message = body.message.trim();

  if (
    !name ||
    !message ||
    name.length > 80 ||
    message.length > 1000
  ) {
    return errorResponse("Invalid name or message.", 422);
  }

  const previous = store.get(key);

  if (previous) {
    if (
      previous.name !== name ||
      previous.message !== message
    ) {
      return Response.json(
        {
          error: {
            code: "CONFLICT",
            message: "Key already used with different input.",
          },
        },
        { status: 409 }
      );
    }

    return Response.json(previous.item, {
      status: 200,
      headers: { "Idempotency-Replayed": "true" },
    });
  }

    try {
    const item = await addFeedback(name, message);

    store.set(key, { name, message, item });

    return Response.json(item, { status: 201 });
  } catch {
    return Response.json(
      {
        error: {
          code: "SERVER_ERROR",
          message: "Could not save feedback.",
        },
      },
      { status: 500 }
    );
  }
}