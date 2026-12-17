import React from 'react'
import CodeMirror from '@uiw/react-codemirror';
import { darcula, darculaInit, } from '@uiw/codemirror-theme-darcula';
import { tags as t } from "@lezer/highlight";
import {  loadLanguage } from '@uiw/codemirror-extensions-langs';
import { useSelector,useDispatch } from 'react-redux';
import type { Rootstate } from '../redux/store';
import { updateCodeValue } from '../redux/slices/CompilerSilce';
import { useEffect } from 'react';

function CodeEditor() {
  let langNames = useSelector((state: Rootstate) => state.compilerSlice.currentLanguage)
  const dispatch = useDispatch()
 
  
  const fullCode = useSelector((state: Rootstate) => state.compilerSlice.fullcode)
  
    const onChange = React.useCallback((val: string) => {
        dispatch(updateCodeValue({language:langNames, code:val}))
    }, [langNames, dispatch]);
    return (
        <div>
            <CodeMirror
            value={fullCode[langNames]}
            height="calc(100vh-110px)"
            extensions={[loadLanguage(langNames)!]}
            onChange={onChange}
             theme={darcula}
            />
         <CodeMirror
  theme={darculaInit({
    settings: {
      caret: '#c6c6c6',
      fontFamily: 'monospace',
    },
    styles: [
      { tag: t.comment, color: '#6272a4' },
    ]
  })}
/>

        </div>
    )
}

export default CodeEditor
