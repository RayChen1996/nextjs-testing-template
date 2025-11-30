import React from "react";

export default function Image(props) {
  const { alt = "", src = "", fill, ...rest } = props;
  const normalizedProps = { alt, src, ...rest };

  // The real Next.js Image component interprets the `fill` prop, but in tests we
  // only need a basic img element. Keep a data attribute to preserve intent
  // without passing a boolean attribute to the DOM.
  if (fill) {
    normalizedProps["data-fill"] = "true";
  }

  return React.createElement("img", normalizedProps);
}
