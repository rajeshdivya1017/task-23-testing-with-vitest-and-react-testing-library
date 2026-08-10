import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import useDebounce from "../useDebounce";


describe("useDebounce", () => {


  it("returns initial value", () => {

    const { result } = renderHook(() =>
      useDebounce("hello", 500)
    );


    expect(result.current)
      .toBe("hello");

  });



  it("updates value after delay", () => {

    vi.useFakeTimers();


    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 500),
      {
        initialProps: {
          value: "hello",
        },
      }
    );


    rerender({
      value: "react",
    });


    expect(result.current)
      .toBe("hello");



    act(() => {

      vi.advanceTimersByTime(500);

    });



    expect(result.current)
      .toBe("react");


    vi.useRealTimers();

  });


});