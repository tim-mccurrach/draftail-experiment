import React from "react";
import { RichUtils, Modifier, EditorState } from "draft-js";

const COLORS = [
  { label: "Red", style: "COLOR_RED", color: "#e74c3c" },
  { label: "Blue", style: "COLOR_BLUE", color: "#2980b9" },
  { label: "Green", style: "COLOR_GREEN", color: "#27ae60" },
  { label: "Yellow", style: "COLOR_YELLOW", color: "#f1c40f" },
];

export const COLOR_STYLE_MAP = COLORS.reduce((map, { style, color }) => {
  map[style] = { color };
  return map;
}, {});

const ALL_COLOR_STYLES = COLORS.map((c) => c.style);

function getActiveColor(editorState) {
  const currentStyle = editorState.getCurrentInlineStyle();
  return ALL_COLOR_STYLES.find((s) => currentStyle.has(s)) || "";
}

function applyColor(editorState, colorStyle) {
  const selection = editorState.getSelection();
  const nextContentState = ALL_COLOR_STYLES.reduce(
    (contentState, style) => Modifier.removeInlineStyle(contentState, selection, style),
    editorState.getCurrentContent(),
  );
  let nextEditorState = EditorState.push(editorState, nextContentState, "change-inline-style");

  if (colorStyle) {
    nextEditorState = RichUtils.toggleInlineStyle(nextEditorState, colorStyle);
  }
  return nextEditorState;
}

const ColorSelector = ({ getEditorState, onChange }) => {
  const editorState = getEditorState();
  const activeColor = getActiveColor(editorState);

  const handleChange = (e) => {
    const value = e.target.value;
    const next = applyColor(editorState, value);
    onChange(next);
  };

  return (
    <select
      value={activeColor}
      onChange={handleChange}
      style={{ height: 28, marginLeft: 4, cursor: "pointer" }}
    >
      <option value="">Color</option>
      {COLORS.map(({ label, style }) => (
        <option key={style} value={style}>
          {label}
        </option>
      ))}
    </select>
  );
};

export default ColorSelector;
