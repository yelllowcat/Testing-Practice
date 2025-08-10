import {
  calculator,
  capitalize,
  reverseString,
  analyzeArray,
  ceasar,
} from "./capitalize";
test("capitalize first letter", () => {
  expect(capitalize("hello")).toBe("Hello");
});
test("capitalize first letter", () => {
  expect(capitalize("tree")).toBe("Tree");
});
test("reversed string", () => {
  expect(reverseString("Tree")).toBe("eerT");
});
test("reversed string 2", () => {
  expect(reverseString("hello")).toBe("olleh");
});
test("reversed string 2", () => {
  expect(reverseString("hello")).toBe("olleh");
});

test("calc sum", () => {
  expect(calculator.sum(1, 1)).toBe(2);
});
test("calc substract", () => {
  expect(calculator.substract(12, 5)).toBe(7);
});
test("calc divide", () => {
  expect(calculator.divide(20, 5)).toBe(4);
});
test("calc multiply", () => {
  expect(calculator.multiply(5, 5)).toBe(25);
});
test("analize array", () => {
  expect(analyzeArray([1, 2, 3, 4, 5])).toEqual({
    average: 3,
    min: 1,
    max: 5,
    length: 5,
  });
});
test("analize array", () => {
  expect(analyzeArray([1, 2, 3, 4, 5, 6])).toEqual({
    average: 3,
    min: 1,
    max: 6,
    length: 6,
  });
});

test("ceasar1", () => {
  expect(ceasar("xyz", 3)).toBe("abc");
});
test("ceasar2", () => {
  expect(ceasar("Hello, World!", 3)).toBe("Khoor, Zruog!");
});
