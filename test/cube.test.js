import {cube} from "../kazam-qa-assignment/util.js";
import {jest} from '@jest/globals';
describe("cube function tests", () => {

  // Expected working cases
  test("cube of 3 should be 27", () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    cube(3);
    expect(consoleSpy).toHaveBeenCalledWith(27);
  });
  test("calling cube with empty arguments should give error", () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    cube();
    expect(consoleSpy).toHaveBeenCalledWith();
  });
  test("cube of 0 should be 0", () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    cube(0);
    expect(consoleSpy).toHaveBeenCalledWith(0);
  });

  test("cube of -3 should be -27", () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    cube(-3);
    expect(consoleSpy).toHaveBeenCalledWith(-27);

  });

  test("cube of -1 should be -1", () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    cube(-1);
    expect(consoleSpy).toHaveBeenCalledWith(-1);

  });

  // Potential failure cases (to reveal bug)
  test("cube of very large numbers", () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    cube(10);
    expect(consoleSpy).toHaveBeenCalledWith(1000);
  });

  test("should throw or return NaN for non-numeric inputs", () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    cube("abc");
    expect(consoleSpy).toHaveBeenCalledWith(NaN);
  });
  test("should throw or return NaN for non-numeric inputs", () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    cube(null);
    expect(consoleSpy).toHaveBeenCalledWith(undefined);
  });

});