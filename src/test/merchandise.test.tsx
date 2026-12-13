import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MerchSection } from "@/components/site/Sections";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Merchandise colour previews", () => {
  it("automatically plays every product without hover and can pause and resume", () => {
    const { container } = render(<MerchSection />);
    expect(container.querySelector("section")).toHaveAttribute("data-merch-playing", "true");
    fireEvent.click(screen.getByRole("button", { name: "Pause colour previews" }));
    expect(container.querySelector("section")).toHaveAttribute("data-merch-playing", "false");
    fireEvent.click(screen.getByRole("button", { name: "Play colour previews" }));
    expect(container.querySelector("section")).toHaveAttribute("data-merch-playing", "true");
  });

  it("does not autoplay when the visitor prefers reduced motion", () => {
    const matchMedia = window.matchMedia;
    vi.spyOn(window, "matchMedia").mockImplementation((query) => ({ ...matchMedia(query), matches: true }));
    const { container } = render(<MerchSection />);
    expect(container.querySelector("section")).toHaveAttribute("data-merch-playing", "false");
    fireEvent.click(screen.getByRole("button", { name: "Play colour previews" }));
    expect(container.querySelector("section")).toHaveAttribute("data-merch-playing", "true");
  });
});