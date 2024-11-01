import EditorJS from '@editorjs/editorjs';
import Header from '@editorjs/header';
import Paragraph from '@editorjs/paragraph';
import Code from '@editorjs/code';
import Delimiter from '@editorjs/delimiter';
import Quote from '@editorjs/quote';
import { useEffect } from 'react';

const Editor = () => {

  useEffect(() => {
    const handleSave = async () => {
      const savedData = await newEditor.save();
      console.log(savedData);
    };

    const newEditor = new EditorJS({
      holder: 'editorjs',
      autofocus: true,
      tools: {
        header: {
          class: Header,
          config: {
            placeholder: 'Title',
          },
        },
        paragraph: {
          class: Paragraph,
          config: {
            placeholder: 'Tell your story...',
          },
        },
        code: {
          class: Code,
        },
        delimiter: {
          class: Delimiter,
        },
        quote: {
          class: Quote,
        },
      },
      data: {
        blocks: [
          {
            type: "header",
            data: {
              text: "",
            }
          },
          {
            type: "paragraph",
            data: {
              text: "",
            }
          }
        ]
      },
      onChange: handleSave,
    });
  },[])

  return (
    <div id="editorjs" />
  );
};

export default Editor;
