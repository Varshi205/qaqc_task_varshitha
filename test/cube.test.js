import {cube} from "../kazam-qa-assignment/util.js";
import {jest} from '@jest/globals';
describe("cube function tests", () => {

  // Each test uses jest.spyOn to mock console.log. This allows us to capture and verify what is logged by the cube function without actually printing to the console during tests.

  // Test: cube of a positive integer
  test("cube of 3 should be 27", () => {
    // Spy on console.log to intercept output
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    cube(3);
    // Check that console.log was called with 27
    expect(consoleSpy).toHaveBeenCalledWith(27);
  });

  // Test: calling cube with no arguments
  test("calling cube with empty arguments should give error", () => {
    // Spy on console.log to intercept output
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    cube();
    // Check that console.log was called (with undefined or error)
    expect(consoleSpy).toHaveBeenCalledWith();
  });

  // Test: cube of zero
  test("cube of 0 should be 0", () => {
    // Spy on console.log to intercept output
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    cube(0);
    // Check that console.log was called with 0
    expect(consoleSpy).toHaveBeenCalledWith(0);
  });

  // Test: cube of a negative integer
  test("cube of -3 should be -27", () => {
    // Spy on console.log to intercept output
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    cube(-3);
    // Check that console.log was called with -27
    expect(consoleSpy).toHaveBeenCalledWith(-27);
  });

  // Test: cube of -1
  test("cube of -1 should be -1", () => {
    // Spy on console.log to intercept output
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    cube(-1);
    // Check that console.log was called with -1
    expect(consoleSpy).toHaveBeenCalledWith(-1);
  });

  // Test: cube of a typical large number
  test("cube of very large numbers", () => {
    // Spy on console.log to intercept output
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    cube(10);
    // Check that console.log was called with 1000
    expect(consoleSpy).toHaveBeenCalledWith(1000);
  });

  // Test: cube with a non-numeric string input
  test("should throw or return NaN for non-numeric inputs", () => {
    // Spy on console.log to intercept output
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    cube("abc");
    // Check that console.log was called with NaN
    expect(consoleSpy).toHaveBeenCalledWith(NaN);
  });

  // Test: cube with null input
  test("should throw or return NaN for non-numeric inputs", () => {
    // Spy on console.log to intercept output
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    cube(null);
    // Check that console.log was called with undefined
    expect(consoleSpy).toHaveBeenCalledWith(undefined);
  });

});