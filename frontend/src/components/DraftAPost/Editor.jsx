import EditorJS from '@editorjs/editorjs';
import Header from '@editorjs/header';
import Paragraph from '@editorjs/paragraph';
import Code from '@editorjs/code';
import Delimiter from '@editorjs/delimiter';
import Quote from '@editorjs/quote';
import { useEffect, useRef, useContext } from 'react';
import { PublishStory } from './NewStoryPage';
import { useLocation } from 'react-router-dom';

const Editor = () => {
  const { storyData, setStoryData, setIsSaved } = useContext(PublishStory);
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

      setTimeout(() => {
        setStoryData(dataRef.current);
        console.log(storyData);
      }, 0);
      console.log(storyData)
      setStoryData(prevData => {
        const updatedData = {
          ...prevData,
          storyId: location.state.id,
          title: savedData.blocks[0].data.text,
          content: savedData.blocks.slice(1)
        };
        console.log(location.state.id)
        dataRef.current = updatedData;
        setTimeout(()=>{setStoryData(updatedData);
          console.log(storyData);
        },0);
        console.log(storyData)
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
              text: location.state.title,
            }
          },
          ...location.state.content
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
          body: JSON.stringify(dataRef.current)
        });
      }
    };
  }, [setIsSaved]);

  return (
    <div id="editorjs" />
  );
};

export default Editor;