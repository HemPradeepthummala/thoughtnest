import EditorJS from '@editorjs/editorjs';
import Header from '@editorjs/header';
import Paragraph from '@editorjs/paragraph';
import Code from '@editorjs/code';
import Delimiter from '@editorjs/delimiter';
import Quote from '@editorjs/quote';
import { useEffect, useState, useRef } from 'react';

const Editor = ({ setIsSaved }) => {
  const [data, setData] = useState({
    title: "",
    content: []
  });

  const dataRef = useRef(data);
  const editorInstance = useRef(null);
  const didInitializeRef = useRef(false);

  useEffect(() => {
    if (didInitializeRef.current) return;
    didInitializeRef.current = true;
    const handleSave = async () => {
      setIsSaved('saving....');
      const savedData = await editorInstance.current.save();
      setTimeout(() => setIsSaved('saved'), 2000);
      
      setData(prevData => {
        const updatedData = {
          ...prevData,
          title: savedData.blocks[0].data.text,  
          content: savedData.blocks.slice(1)
        };
        dataRef.current = updatedData;
        return updatedData;
      });
    };

    editorInstance.current = new EditorJS({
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

    return async () => {
      if (dataRef.current.title !== '' || dataRef.current.content.length > 0) {
        await fetch('http://localhost:8000/story', {
          method: 'PUT',
          credentials: 'include',
          headers: {
            'accept': 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(dataRef.current),
        });
      }
      if (editorInstance.current) {
        editorInstance.current.destroy();
        editorInstance.current = null;
      }
    };
  }, [setIsSaved]);

  return (
    <div id="editorjs" />
  );
};

export default Editor;
