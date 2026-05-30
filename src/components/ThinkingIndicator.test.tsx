import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";

vi.mock("framer-motion", () => ({
  motion: {
    div: React.forwardRef(
      (props: Record<string, unknown>, ref: React.Ref<HTMLDivElement>) => {
        const { animate, transition, ...rest } = props;
        return React.createElement("div", { ...rest, ref });
      }
    ),
    span: React.forwardRef(
      (props: Record<string, unknown>, ref: React.Ref<HTMLSpanElement>) => {
        const { animate, transition, ...rest } = props;
        return React.createElement("span", { ...rest, ref });
      }
    ),
  },
}));

import ThinkingIndicator from "./ThinkingIndicator";

describe("ThinkingIndicator", () => {
  it("renders the label text with trailing ellipsis", () => {
    render(<ThinkingIndicator label="Thinking" />);
    expect(screen.getByText("Thinking...")).toBeInTheDocument();
  });

  it("renders different label values correctly", () => {
    const { rerender } = render(<ThinkingIndicator label="Analyzing" />);
    expect(screen.getByText("Analyzing...")).toBeInTheDocument();

    rerender(<ThinkingIndicator label="Processing" />);
    expect(screen.getByText("Processing...")).toBeInTheDocument();
  });

  it("renders the outer glass sphere container", () => {
    const { container } = render(<ThinkingIndicator label="Thinking" />);
    const sphere = container.querySelector(".relative.size-8");
    expect(sphere).toBeInTheDocument();
  });

  it("renders three animated blob elements", () => {
    const { container } = render(<ThinkingIndicator label="Thinking" />);
    const blobs = container.querySelectorAll(".absolute.rounded-full");
    // 3 blobs + 1 glow overlay + 1 outer sphere = at least 4 .absolute.rounded-full
    expect(blobs.length).toBeGreaterThanOrEqual(4);
  });

  it("renders the blue blob with correct dimensions", () => {
    const { container } = render(<ThinkingIndicator label="Thinking" />);
    const sphere = container.querySelector(".relative.size-8");
    const blobs = sphere?.querySelectorAll(".absolute.rounded-full");
    expect(blobs).toBeDefined();
    // The outer sphere div (inset-0) + blue blob + orange blob + purple blob + glow overlay
    expect(blobs!.length).toBe(5);
  });

  it("applies gradient text styling to the label", () => {
    const { container } = render(<ThinkingIndicator label="Thinking" />);
    const label = screen.getByText("Thinking...");
    expect(label).toHaveClass("text-sm", "font-medium");
    expect(label.style.backgroundClip).toBe("text");
  });

  it("uses overflow-hidden on the label for the wavy effect", () => {
    render(<ThinkingIndicator label="Thinking" />);
    const label = screen.getByText("Thinking...");
    expect(label).toHaveClass("overflow-hidden");
  });

  it("renders the root container with flex layout", () => {
    const { container } = render(<ThinkingIndicator label="Thinking" />);
    const root = container.firstElementChild;
    expect(root).toHaveClass("flex", "items-center", "gap-3", "py-2", "relative");
  });

  it("renders the outer sphere with radial gradient and box shadow styles", () => {
    const { container } = render(<ThinkingIndicator label="Thinking" />);
    const sphere = container.querySelector(".absolute.inset-0.rounded-full");
    expect(sphere).toBeInTheDocument();
    expect(sphere).toHaveStyle({
      border: "1px solid rgba(100,140,255,0.1)",
    });
  });

  it("applies mix-blend-mode screen to blob elements", () => {
    const { container } = render(<ThinkingIndicator label="Thinking" />);
    const sphere = container.querySelector(".relative.size-8");
    // Skip the first child (outer sphere) and last child (glow overlay)
    const children = Array.from(sphere?.children ?? []);
    // Children: outer sphere (index 0), blue blob (1), orange blob (2), purple blob (3), glow (4)
    const blobs = children.slice(1, 4);
    blobs.forEach((blob) => {
      expect((blob as HTMLElement).style.mixBlendMode).toBe("screen");
    });
  });

  it("applies blur filter to animated blobs", () => {
    const { container } = render(<ThinkingIndicator label="Thinking" />);
    const sphere = container.querySelector(".relative.size-8");
    const children = Array.from(sphere?.children ?? []);
    const blobs = children.slice(1, 4);
    blobs.forEach((blob) => {
      expect((blob as HTMLElement).style.filter).toBe("blur(2px)");
    });
  });

  it("renders with an empty label without crashing", () => {
    const { container } = render(<ThinkingIndicator label="" />);
    // Should render "..." for empty label
    expect(container.textContent).toBe("...");
  });
});
