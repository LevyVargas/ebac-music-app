const { sumArray, countWords, findMax, isDivisible } = require('./functions');


describe('sumArray', () => {
    it('Try an array of positive numbers.', () => {
        expect(sumArray([1, 2, 3])).toBe(6);
    });
    it('Try an array of negative numbers.', () => {
        expect(sumArray([-1, -2, -3])).toBe(-6);
    });
    it('Try with an empty array (it should return 0).', () => {
        expect(sumArray([])).toBe(0);
    });
    it('Try an array that includes 0.', () => {
        expect(sumArray([0, 1, 2])).toBe(3);
    });
});

describe('countWords', () => {
    it('Try a normal text string.', () => {
        expect(countWords('Say hello world')).toBe(3);
    });
    it('Try a string with leading and trailing spaces.', () => {
        expect(countWords('  Say hello world  ')).toBe(3);
    });
    it('Try an empty string (it should return 0).', () => {
        expect(countWords('')).toBe(0);
    })
    it('Try a string with consecutive spaces between words.', () => {
        expect(countWords('Say   hello   world')).toBe(3);
    });
});

describe('findMax', () => {
    it('Try an array of positive numbers.', () => {
        expect(findMax([1, 2, 3])).toBe(3);
    });
    it('Try an array of negative numbers.', () => {
        expect(findMax([-1, -2, -3])).toBe(-1);
    });
    it('Try an empty array (it should return null).', () => {
        expect(findMax([])).toBe(null);
    });
    it('Try an array where all the numbers are equal.', () => {
        expect(findMax([1, 1, 1, 1])).toBe(1);
    });
});

describe('isDivisible', () => {
    it('Try with divisible numbers.', () => {
        expect(isDivisible(10, 2)).toBe(true);
    });
    it('Try with non-divisible numbers.', () => {
        expect(isDivisible(10, 3)).toBe(false);
    });
    it('Try with a divisor of 0 (it should return an error message)', () => {
        expect(isDivisible(10, 0)).toBe('Divisor cannot be zero.');
    });
    it('Try with negative numbers as input.', () => {
        expect(isDivisible(-10, -2)).toBe(true);
    });
});

