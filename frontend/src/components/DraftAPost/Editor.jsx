import EditorJS from '@editorjs/editorjs';
import Header from '@editorjs/header';
import Paragraph from '@editorjs/paragraph';
import Code from '@editorjs/code';
import Delimiter from '@editorjs/delimiter';
import { useEffect, useRef, useContext } from 'react';
import { PublishStory } from './NewStoryPage';
import { useLocation } from 'react-router-dom';

const Editor = () => {
  const { setStoryData, setIsSaved, draft, setState } = useContext(PublishStory);
  const location = useLocation();
  const data = {
    title: "",
    content: [],
    storyId: location.state.id
  };

  const dataRef = useRef(data);

  useEffect(() => {
    const handleSave = async () => {
      setIsSaved('saving....');
      const savedData = await newEditor.save();
      savedData.blocks.forEach(block => {
        if (block.data && block.data.text) {
          block.data.text = block.data.text.replace(/&nbsp;/g, ' ');
        }
      });

      setTimeout(() => setIsSaved('saved'), 1000);

      dataRef.current = {
        storyId: location.state.id,
        title: savedData.blocks[0].data.text,
        content: savedData.blocks.slice(1)
      };

      setStoryData(prevData => {
        const updatedData = {
          ...prevData,
          storyId: location.state.id,
          title: savedData.blocks[0].data.text,
          content: savedData.blocks.slice(1)
        };
        dataRef.current = updatedData;
        if(!(updatedData.title&&updatedData.content)){
          setState(false)
        } else setState(true)
      });

    };
    const newEditor = new EditorJS({
      holder: 'editorjs',
      autofocus: true,
      tools: {
        header: {
          class: Header,
          config: {
            placeholder: 'Title',
            levels:[1,2,3,4],
            defaultLevel:1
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
        }
      },
      data: {
        blocks: [
          {
            type: "header",
            data: {
              text: location.state.title,
              level:1
            }
          },
          ...location.state.content
        ]
      },
      onChange: handleSave,
    });

    return async () => {
      if (!dataRef.current.content) {
        return null;
      }
      if (dataRef.current.title !== '' || dataRef.current.content.length > 0) {
        if (dataRef.current.title === '') {
          dataRef.current.title = 'untitled'
        }
        await fetch('http://localhost:8000/story', {
          method: 'PUT',
          credentials: 'include',
          headers: {
            'accept': 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(dataRef.current)
        });
        dataRef.current='';
      }
    };
  }, [draft]);

  return (
    <div id="editorjs" />
  );
};

export default Editor;