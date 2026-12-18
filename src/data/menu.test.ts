import test from "node:test";
import assert from "node:assert/strict";
import { brandConfig, buildDirectionsUrl } from "../config/brand";
import { bowlMenuItems, filterMenuData, formatRupees, waffleMenuItems } from "./menu";

test("brand config preserves exact contact and coordinate values", () => {
  assert.equal(brandConfig.name, "THE 12/12");
  assert.equal(brandConfig.phone, "+911234567890");
  assert.equal(brandConfig.instagram, "@the_12by12");
  assert.equal(brandConfig.instagramUrl, "https://www.instagram.com/the_12by12/");
  assert.equal(brandConfig.latitude, 19.3593056);
  assert.equal(brandConfig.longitude, 72.8564167);
  assert.equal(
    buildDirectionsUrl(),
    "https://www.google.com/maps/dir/?api=1&destination=19.3593056,72.8564167"
  );
});

test("waffle menu contains all 12 items with accurate Candy/Sandwich pricing and bestsellers", () => {
  assert.equal(waffleMenuItems.length, 12);

  const expectedWaffles: Array<[string, number, number | null, boolean]> = [
    ["Dark Delight", 59, 99, false],
    ["Milk Delight", 69, 109, false],
    ["White Delight", 69, 109, false],
    ["Dark White Delight", 79, 119, false],
    ["Triple Chocolate", 89, 139, true],
    ["Oreo Chocolate", 89, 139, false],
    ["Kitkat Delight", 89, 139, true],
    ["Nutella Nirvana", 109, 169, false],
    ["Lotus Biscoff", 109, 169, false],
    ["Blueberry Bliss", 109, 169, false],
    ["Strawberry Chocolate", 179, null, false],
    ["Strawberry Tripple Chocolate", 199, null, false],
  ];

  expectedWaffles.forEach(([name, candy, sandwich, bestSeller], index) => {
    const item = waffleMenuItems[index];
    assert.equal(item.name, name);
    assert.equal(item.candyPrice, candy);
    assert.equal(item.sandwichPrice, sandwich);
    assert.equal(Boolean(item.bestSeller), bestSeller);
  });
});

test("chocolate dessert bowl menu contains all 9 items with accurate Regular/Large pricing and bestsellers", () => {
  assert.equal(bowlMenuItems.length, 9);

  const expectedBowls: Array<[string, number, number, boolean]> = [
    ["Dark Chocolate Bowl", 110, 170, false],
    ["Classic Chocolate Bowl", 120, 180, false],
    ["Triple Chocolate Bowl", 130, 190, true],
    ["Oreo Chocolate Bowl", 140, 190, false],
    ["Kit-kat Chocolate Bowl", 150, 200, true],
    ["Dry Fruit Chocolate Bowl", 160, 200, false],
    ["Strawberry Chocolate Bowl", 170, 220, false],
    ["Lotus Biscoff Chocolate Bowl", 200, 300, false],
    ["Nutella Chocolate Bowl", 200, 300, true],
  ];

  expectedBowls.forEach(([name, regular, large, bestSeller], index) => {
    const item = bowlMenuItems[index];
    assert.equal(item.name, name);
    assert.equal(item.regularPrice, regular);
    assert.equal(item.largePrice, large);
    assert.equal(Boolean(item.bestSeller), bestSeller);
  });
});

test("filterMenuData keeps waffle and bowl categories separated cleanly", () => {
  const all = filterMenuData("all");
  assert.equal(all.waffles.length, 12);
  assert.equal(all.bowls.length, 9);

  const wafflesOnly = filterMenuData("waffles");
  assert.equal(wafflesOnly.waffles.length, 12);
  assert.equal(wafflesOnly.bowls.length, 0);

  const bowlsOnly = filterMenuData("bowls");
  assert.equal(bowlsOnly.waffles.length, 0);
  assert.equal(bowlsOnly.bowls.length, 9);

  const specials = filterMenuData("specials");
  assert.ok(specials.waffles.some((w) => w.name === "Triple Chocolate"));
  assert.ok(specials.bowls.some((b) => b.name === "Nutella Chocolate Bowl"));
  assert.equal(formatRupees(199), "₹199");

  for (const item of [...waffleMenuItems, ...bowlMenuItems]) {
    assert.ok(item.image.length > 0, `Expected real photo path for ${item.name}`);
    assert.ok(
      item.image.startsWith("/src/assets/images/") || item.image.startsWith("/assets/aistudio/"),
      `Unexpected image path for ${item.name}: ${item.image}`
    );
  }
});
