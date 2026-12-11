'use strict';

const checkType = (value, type) =>
  value !== null && value !== undefined && value.constructor === type;

const contract = (fn, ...types) => {
  const argTypes = types.slice(0, -1);
  const resultType = types[types.length - 1];

  return (...args) => {
    argTypes.forEach((type, i) => {
      if (!checkType(args[i], type)) {
        throw new TypeError(`Argument ${i + 1}: expected ${type.name}`);
      }
    });

    const result = fn(...args);

    if (!checkType(result, resultType)) {
      throw new TypeError(`Result: expected ${resultType.name}`);
    }

    return result;
  };
};

const add = (a, b) => a + b;
const addNumbers = contract(add, Number, Number, Number);
const res1 = addNumbers(2, 3);
console.dir(res1);

const concat = (s1, s2) => s1 + s2;
const concatStrings = contract(concat, String, String, String);
const res2 = concatStrings('Hello ', 'world!');
console.dir(res2);