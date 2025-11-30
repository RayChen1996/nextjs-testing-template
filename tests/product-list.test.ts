import assert from "node:assert/strict";
import { after, describe, it } from "node:test";
import { renderToString } from "react-dom/server";
import ProductList, { fetchProducts } from "../app/components/ProductList.tsx";

type MockResponse = {
  ok: boolean;
  status: number;
  json: () => Promise<unknown>;
};

const originalFetch = global.fetch;

const createFetchMock = (response: MockResponse) =>
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async (_input: RequestInfo | URL, _init?: RequestInit) =>
    new Response(await response.json().then((data) => JSON.stringify(data)), {
      status: response.status,
    });

after(() => {
  global.fetch = originalFetch;
});

describe("fetchProducts", () => {
  it("returns a flattened product array", async () => {
    const mockProducts = {
      coffee: {
        id: "coffee",
        title: "Coffee Beans",
        price: 150,
        origin_price: 200,
      },
      tea: {
        id: "tea",
        title: "Milk Tea",
        price: 90,
      },
    };

    global.fetch = createFetchMock({
      ok: true,
      status: 200,
      json: async () => ({ products: mockProducts }),
    });

    const products = await fetchProducts("raychen");

    assert.equal(products.length, 2);
    assert.deepEqual(products[0], mockProducts.coffee);
    assert.deepEqual(products[1], mockProducts.tea);
  });

  it("throws when the API returns a non-OK status", async () => {
    global.fetch = async () => new Response("error", { status: 500 });

    await assert.rejects(() => fetchProducts("raychen"), /Failed to load products/);
  });
});

describe("ProductList", () => {
  it("renders product cards when data is available", async () => {
    const mockProducts = {
      coffee: {
        id: "coffee",
        title: "Coffee Beans",
        price: 150,
        category: "Drink",
        description: "Rich flavor",
        imageUrl: "https://fake.local/coffee.png",
      },
      tea: {
        id: "tea",
        title: "Milk Tea",
        price: 90,
        category: "Drink",
      },
    };

    global.fetch = createFetchMock({
      ok: true,
      status: 200,
      json: async () => ({ products: mockProducts }),
    });

    const element = await ProductList({ apiPath: "raychen" });
    const html = renderToString(element as React.ReactElement);

    assert.match(html, /Coffee Beans/);
    assert.match(html, /Milk Tea/);
    assert.match(html, /products\/all/);
  });

  it("renders an error message on failure", async () => {
    global.fetch = async () => new Response("error", { status: 503 });

    const element = await ProductList({ apiPath: "raychen" });
    const html = renderToString(element as React.ReactElement);

    assert.match(html, /Unable to load products/);
    assert.match(html, /503/);
  });
});
