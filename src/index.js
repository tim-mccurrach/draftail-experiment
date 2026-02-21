import React, { useState } from "react";
import ReactDOM from "react-dom";
import { EditorState } from "draft-js";
import { DraftailEditor, BLOCK_TYPE, INLINE_STYLE } from "draftail";

import "draft-js/dist/Draft.css";
import "draftail/dist/draftail.css";

import ColorSelector, { COLOR_STYLE_MAP } from "./ColorSelector";

const App = () => {
  const [editorState, setEditorState] = useState(EditorState.createEmpty());

  return (
    <DraftailEditor
      editorState={editorState}
      onChange={setEditorState}
      blockTypes={[
        { type: BLOCK_TYPE.HEADER_TWO },
        { type: BLOCK_TYPE.UNORDERED_LIST_ITEM },
      ]}
      inlineStyles={[
        { type: INLINE_STYLE.BOLD },
        { type: INLINE_STYLE.ITALIC },
      ]}
      controls={[{ inline: ColorSelector }]}
      customStyleMap={COLOR_STYLE_MAP}
    />
  );
};

ReactDOM.render(<App />, document.getElementById("root"));
