'use client';

import { memo, useEffect, useMemo, useState } from 'react';

import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { Editor } from '@ckeditor/ckeditor5-core';
import { FieldErrors } from 'react-hook-form';
import { Form } from '@/React-Bootstrap';
import { INFO } from '@/assets/images';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';

interface EditorProps {
  handleContentChange(name: string, content: string): void;
  defaultValue?: string;
  label: string;
  disabled?: boolean;
  required: boolean;
  name: string;
  errors: FieldErrors;
  hoverTitle?: string;
  externalError?: string;
}

function TextEditor({
  handleContentChange,
  label,
  name,
  errors,
  required = false,
  disabled = false,
  defaultValue = '',
  hoverTitle,
  externalError,
}: EditorProps) {
  const [loaded, setLoaded] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [startEditing, setStartEditing] = useState<boolean>(false);
  const editorConfiguration = useMemo(() => {
    return {
      toolbar: [
        'heading',
        '|',
        'bold',
        'italic',
        'link',
        'bulletedList',
        'numberedList',
        '|',
        'outdent',
        'indent',
        '|',
        // 'imageUpload',
        'blockQuote',
        // 'insertTable',
        // 'mediaEmbed',
        'undo',
        'redo',
      ],
      placeholder: 'Write a Description',
    };
  }, []);

  useEffect(() => {
    setLoaded(true);
  }, []);

  if (loaded) {
    return (
      <Form.Group className="form-group" controlId={name}>
        <div>
          <Form.Label>{label}</Form.Label>
          {required && <span className="text-danger mt-2">* </span>}
          {hoverTitle && (
            <div
              className="hover-container"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <ImageWithPlaceholder
                src={INFO}
                alt="Product"
                width={14}
                height={14}
                className="product-image"
                data-toggle="tooltip"
                data-placement="top"
              />
              {isHovered && <div className="hover-div">{hoverTitle}</div>}
            </div>
          )}
        </div>
        <CKEditor
          disabled={disabled}
          editor={ClassicEditor as any}
          config={editorConfiguration}
          data={defaultValue}
          onChange={(event, editor: any) => {
            if (startEditing) {
              const data = editor.getData();
              handleContentChange(name, data);
            }
          }}
          onFocus={() => {
            setStartEditing(true);
          }}
        />
        {externalError ? (
          <p className="text-danger mt-2">{externalError}</p>
        ) : (
          errors[name] && (
            <p className="text-danger mt-2">
              {errors[name]?.message?.toString()}
            </p>
          )
        )}
      </Form.Group>
    );
  } else {
    return <span>Editor is loading!</span>;
  }
}

export default memo(TextEditor);
