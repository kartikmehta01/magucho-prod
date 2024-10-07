import {
  ReactTags,
  SuggestionsTransform,
  TagRendererProps,
} from 'react-tag-autocomplete';
import { useCallback, useEffect, useState } from 'react';

import { FieldErrors } from 'react-hook-form';
import { Form } from 'react-bootstrap';
import { INFO } from '@/assets/images';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { MultiTagMessages } from '@/features/rating/constant/static';
import { OptionsProps } from '@/elements/Select';
import { createLabelsFromValues } from 'lib/helper/functional';

const MultiTagInput = ({
  label = '',
  suggestions = [],
  required,
  placeholder,
  allowNew = true,
  hoverTitle,
  noOptionsText,
  disabled = false,
  allowResize = false,
  isInvalid = false,
  errors,
  name,
  showSelectedTags = true,
  register,
  setValue,
  maxLength,
  onInput,
  minTagValueLength = 0,
  maxTagValueLength = 0,
  renderTag = true,
  defaultTags,
  updateData,
  handleCreateNewItem,
  onAdd,
  maxCharLength = 50,
  onDelete,
}: {
  label?: string;
  hoverTitle?: string;
  placeholder?: string;
  suggestions: OptionsProps[];
  required: boolean;
  allowNew: boolean;
  allowResize?: boolean;
  disabled?: boolean;
  isInvalid?: boolean;
  noOptionsText?: string;
  errors?: any;
  name: string;
  register?: any;
  setValue?: any;
  maxLength?: number;
  minTagValueLength?: number;
  maxTagValueLength?: number;
  defaultTags?: OptionsProps[];
  onInput?: (e: string) => void;
  updateData?: (e: string) => void;
  handleCreateNewItem?: (e: OptionsProps) => void;
  onAdd?: (e: string) => void;
  onDelete?: () => void;
  renderTag?: boolean;
  showSelectedTags?: boolean;
  maxCharLength?: number;
}) => {
  const [tags, setTags] = useState<OptionsProps[]>([]);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isInvalidTag, setIsInvalidTag] = useState<boolean>(isInvalid);
  const [tagError, setTagError] = useState<string | undefined>(
    errors ? errors[name]?.message?.toString() : '',
  );
  const handleDelete = useCallback(
    (i: number) => {
      if (maxLength && tags.length <= maxLength) {
        setIsInvalidTag(false);
        setTagError('');
      }
      const updatedTags = [...tags];
      if (updateData && updatedTags) {
        updateData(updatedTags[i].value);
      }
      updatedTags.splice(i, 1);
      setTags(updatedTags);
      if (onDelete) {
        onDelete();
      }
    },
    [updateData, tags, maxLength],
  );
  const handleAddition = useCallback(
    (tag: OptionsProps) => {
      if (onAdd) {
        onAdd(tag?.value);
      }
      if (updateData && handleCreateNewItem) {
        updateData(tag.value);
        handleCreateNewItem(tag);
      }
      if (allowNew && tag && tag.value) {
        const findElement = suggestions.find(
          (item) => item.value === tag.value,
        );
        if (!findElement) {
          tag = createLabelsFromValues([tag.value], 'format')[0];
        }
      }
      if (maxLength && tags.length >= maxLength) {
        setIsInvalidTag(true);
        setTagError(
          MultiTagMessages.LIMIT.replace(':maxLength', `${maxLength}`),
        );
        return;
      }
      if (
        minTagValueLength &&
        maxTagValueLength &&
        tag?.value?.length >= minTagValueLength &&
        tag?.value?.length <= maxTagValueLength
      ) {
        setTags([...tags, tag]);
        setIsInvalidTag(false);
        setTagError('');
      } else if (minTagValueLength && maxTagValueLength) {
        setIsInvalidTag(true);
        setTagError(MultiTagMessages.TAG_LENGTH);
      } else {
        setTags([...tags, tag]);
      }
    },
    [
      updateData,
      tags,
      maxLength,
      handleCreateNewItem,
      allowNew,
      minTagValueLength,
      maxTagValueLength,
    ],
  );
  useEffect(() => {
    if (defaultTags && tags.length === 0) {
      setTags([...defaultTags]);
    } else if (updateData && defaultTags) {
      setTags([...defaultTags]);
    }
  }, [defaultTags?.length]);

  function findMessages(obj: FieldErrors) {
    function checkRecursively(current: FieldErrors) {
      if (typeof current === 'object' && current !== null) {
        if ('message' in current) {
          return `${current?.message}`;
        }
        for (const key in current) {
          if (current?.hasOwnProperty(key)) {
            return checkRecursively(current[key] as any);
          }
        }
      }
    }
    return checkRecursively(obj);
  }
  const handleSuggestions = (value: string, suggestions: OptionsProps[]) => {
    return suggestions?.filter((item: OptionsProps) => {
      return item?.label?.toLowerCase().includes(value?.toLowerCase()?.trim());
    });
  };

  useEffect(() => {
    if (register && name && setValue) {
      register(name);
      setValue(
        name,
        tags.map((item) => item.value),
      );
    }
  }, [tags]);

  return (
    <div className="form-group">
      {label && <Form.Label>{label}</Form.Label>}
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
          />
          {isHovered && <div className="hover-div">{hoverTitle}</div>}
        </div>
      )}
      <ReactTags
        selected={showSelectedTags ? tags : []}
        activateFirstOption={true}
        suggestions={suggestions}
        onDelete={handleDelete}
        renderTag={renderTag ? undefined : (e: TagRendererProps) => <></>}
        onAdd={(e) => handleAddition(e as OptionsProps)}
        allowNew={allowNew}
        ariaErrorMessage="tag-error"
        placeholderText={placeholder}
        noOptionsText={noOptionsText ?? 'No options found'}
        suggestionsTransform={handleSuggestions as SuggestionsTransform}
        isDisabled={disabled}
        isInvalid={isInvalidTag}
        onValidate={(e: string) => {
          return !e?.includes(' ');
        }}
        allowResize={allowResize}
        {...(onInput && {
          onInput: (e) => {
            if (e?.length < maxCharLength) {
              onInput(e?.trim());
            }
          },
        })}
      />

      {(tagError !== '' || (errors && errors[name]?.length)) && (
        <p id="tag-error" className="text-danger mt-2">
          {tagError
            ? tagError
            : errors[name]
              ? findMessages(errors[name])
              : null}
        </p>
      )}
    </div>
  );
};

export default MultiTagInput;
