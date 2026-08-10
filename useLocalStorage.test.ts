import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import useLocalStorage from "../useLocalStorage";


describe("useLocalStorage", () => {


  beforeEach(() => {
    localStorage.clear();
  });



  it("returns initial value when storage is empty", () => {

    const { result } = renderHook(() =>
      useLocalStorage("test", "hello")
    );


    expect(result.current[0])
      .toBe("hello");

  });



  it("updates localStorage value", () => {

    const { result } = renderHook(() =>
      useLocalStorage("test", "")
    );


    act(() => {

      result.current[1]("React");

    });


    expect(result.current[0])
      .toBe("React");


    expect(
      localStorage.getItem("test")
    ).toBe(JSON.stringify("React"));

  });



  it("loads existing localStorage value", () => {

    localStorage.setItem(
      "test",
      JSON.stringify("Stored Value")
    );


    const { result } = renderHook(() =>
      useLocalStorage("test", "")
    );


    expect(result.current[0])
      .toBe("Stored Value");

  });


});