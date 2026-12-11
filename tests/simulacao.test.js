const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
test('aplica desconto de imposto e ICMS por dentro', () => {
  const script = fs.readFileSync('dist/index.html', 'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
  const listeners = {}, values = { product: 80, shipping: 20, exchange: 5, tax: 20, discount: 10, icms: 20 };
  const form = { addEventListener: (name, fn) => { listeners[name] = fn; } }, result = { classList: { add() {}, remove() {} } };
  const metrics = { children: [], replaceChildren() { this.children = []; }, append(child) { this.children.push(child); } };
  const document = { querySelector: id => ({ '#form': form, '#result': result, '#metrics': metrics })[id], getElementById: id => ({ value: values[id] }), createElement: () => ({ children: [], append(...children) { this.children.push(...children); } }) };
  vm.runInNewContext(script, { document }); listeners.submit({ preventDefault() {} });
  const displayed = metrics.children.map(card => card.children[1].textContent);
  assert.match(displayed[0], /500,00/); assert.match(displayed[1], /90,00/);
  assert.match(displayed[2], /147,50/); assert.match(displayed[3], /737,50/);
});
