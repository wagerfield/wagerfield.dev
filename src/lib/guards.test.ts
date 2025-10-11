import { describe, expect, it } from "vitest"
import {
	isArray,
	isBoolean,
	isNil,
	isNull,
	isNumber,
	isObject,
	isString,
	isUndefined,
} from "./guards"

describe("isArray(value)", () => {
	it("should return true for an array", () => {
		expect(isArray([1, 2, 3])).toBe(true)
		expect(isArray([])).toBe(true)
	})

	it("should return false for non-array types", () => {
		expect(isArray(undefined)).toBe(false)
		expect(isArray(null)).toBe(false)
		expect(isArray("abc")).toBe(false)
		expect(isArray(123)).toBe(false)
		expect(isArray(true)).toBe(false)
		expect(isArray({})).toBe(false)
	})
})

describe("isNull(value)", () => {
	it("should return true for null", () => {
		expect(isNull(null)).toBe(true)
	})

	it("should return false for non-null types", () => {
		expect(isNull(undefined)).toBe(false)
		expect(isNull("abc")).toBe(false)
		expect(isNull(123)).toBe(false)
		expect(isNull(true)).toBe(false)
		expect(isNull({})).toBe(false)
		expect(isNull([])).toBe(false)
	})
})

describe("isUndefined(value)", () => {
	it("should return true for undefined", () => {
		expect(isUndefined(undefined)).toBe(true)
	})

	it("should return false for non-undefined types", () => {
		expect(isUndefined(null)).toBe(false)
		expect(isUndefined("abc")).toBe(false)
		expect(isUndefined(123)).toBe(false)
		expect(isUndefined(true)).toBe(false)
		expect(isUndefined({})).toBe(false)
		expect(isUndefined([])).toBe(false)
	})
})

describe("isNil(value)", () => {
	it("should return true for null or undefined", () => {
		expect(isNil(null)).toBe(true)
		expect(isNil(undefined)).toBe(true)
	})

	it("should return false for non-nil types", () => {
		expect(isNil("abc")).toBe(false)
		expect(isNil(123)).toBe(false)
		expect(isNil(true)).toBe(false)
		expect(isNil({})).toBe(false)
		expect(isNil([])).toBe(false)
	})
})

describe("isBoolean(value)", () => {
	it("should return true for boolean values", () => {
		expect(isBoolean(true)).toBe(true)
		expect(isBoolean(false)).toBe(true)
	})

	it("should return false for non-boolean types", () => {
		expect(isBoolean(undefined)).toBe(false)
		expect(isBoolean(null)).toBe(false)
		expect(isBoolean("abc")).toBe(false)
		expect(isBoolean(123)).toBe(false)
		expect(isBoolean({})).toBe(false)
		expect(isBoolean([])).toBe(false)
	})
})

describe("isNumber(value)", () => {
	it("should return true for number values", () => {
		expect(isNumber(123)).toBe(true)
		expect(isNumber(0)).toBe(true)
		expect(isNumber(-123)).toBe(true)
		expect(isNumber(123.456)).toBe(true)
		expect(isNumber(Infinity)).toBe(true)
		expect(isNumber(NaN)).toBe(true)
	})

	it("should return false for non-number types", () => {
		expect(isNumber(undefined)).toBe(false)
		expect(isNumber(null)).toBe(false)
		expect(isNumber("abc")).toBe(false)
		expect(isNumber(true)).toBe(false)
		expect(isNumber({})).toBe(false)
		expect(isNumber([])).toBe(false)
	})
})

describe("isString(value)", () => {
	it("should return true for string values", () => {
		expect(isString("abc")).toBe(true)
		expect(isString("")).toBe(true)
		expect(isString(`template string`)).toBe(true)
	})

	it("should return false for non-string types", () => {
		expect(isString(undefined)).toBe(false)
		expect(isString(null)).toBe(false)
		expect(isString(123)).toBe(false)
		expect(isString(true)).toBe(false)
		expect(isString({})).toBe(false)
		expect(isString([])).toBe(false)
	})
})

describe("isObject(value)", () => {
	it("should return true for object values", () => {
		expect(isObject({})).toBe(true)
		expect(isObject({ key: "value" })).toBe(true)
		expect(isObject(new Date())).toBe(true)
	})

	it("should return false for non-object types", () => {
		expect(isObject(undefined)).toBe(false)
		expect(isObject(null)).toBe(false)
		expect(isObject("abc")).toBe(false)
		expect(isObject(123)).toBe(false)
		expect(isObject(true)).toBe(false)
		expect(isObject([])).toBe(false)
	})
})
