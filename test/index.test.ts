// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { strict } from "node:assert";
import test from "node:test";

test("expected equal", () => {
	strict.equal("Hello", "Hello");
	strict.equal("Hi", "Hi");
});
