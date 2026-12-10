'use strict';

var test = require('node:test');
var assert = require('node:assert/strict');
var inventory = require('../lib/inventory');
var orders = require('../lib/orders');

test('CURRENT BEHAVIOUR: exactly one sellable unit can be checked', function () {
  var products = [{ id: 7, name: 'Test item', stock: 1, reserved: 0 }];
  assert.deepEqual(inventory.check(products, [{ id: 7, qty: 1 }]), { ok: true });
});

test('CURRENT BEHAVIOUR: requesting two units with one sellable is rejected', function () {
  var products = [{ id: 7, name: 'Test item', stock: 1, reserved: 0 }];
  assert.deepEqual(inventory.check(products, [{ id: 7, qty: 2 }]), {
    ok: false,
    msg: 'Test item is out of stock (1 sellable available)'
  });
});

test('CURRENT BEHAVIOUR: zero quantity is accepted by inventory.check', function () {
  var products = [{ id: 7, name: 'Test item', stock: 1, reserved: 0 }];
  assert.deepEqual(inventory.check(products, [{ id: 7, qty: 0 }]), { ok: true });
});

test('CURRENT BEHAVIOUR: stock 4 with reserved 3 has one sellable unit', function () {
  var products = [{ id: 7, name: 'Test item', stock: 4, reserved: 3 }];
  assert.equal(inventory.getSellableStock(products[0]), 1);
  assert.deepEqual(inventory.check(products, [{ id: 7, qty: 1 }]), { ok: true });
});

test('CURRENT BEHAVIOUR: reserve then cancel pending order restores stock once', function () {
  var product = { id: 7, sku: 'TEST-007', name: 'Test item', stock: 4, reserved: 1 };
  var lineItem = {
    id: product.id,
    sku: product.sku,
    name: product.name,
    hsn: '1006',
    price: 12,
    qty: 2
  };
  var db = {
    products: [product],
    orders: [{ id: 42, status: 'pending', paymentMode: 'cash', items: [lineItem] }]
  };

  var before = { stock: product.stock, reserved: product.reserved };
  inventory.reserve(db.products, [lineItem]);
  var afterReserve = { stock: product.stock, reserved: product.reserved };
  var result = orders.cancel(db, 42, 'test cancellation');
  var afterCancel = { stock: product.stock, reserved: product.reserved };

  assert.deepEqual(before, { stock: 4, reserved: 1 });
  assert.deepEqual(afterReserve, { stock: 2, reserved: 1 });
  assert.equal(result.ok, true);
  assert.deepEqual(afterCancel, { stock: 4, reserved: 1 });

  var secondCancel = orders.cancel(db, 42, 'repeat cancellation');
  assert.equal(secondCancel.ok, false);
  assert.deepEqual({ stock: product.stock, reserved: product.reserved }, afterCancel);
});
