import { ImageUpload } from '@/types';

export const getParsedFileName = (filename: string) => {
  const splitedName = filename.split('.');
  const filtType = filename.split('.').pop();
  splitedName[0] = splitedName[0]
    .replace(/[^a-zA-Z1-9]/g, '-')
    .toLowerCase()
    .substring(0, 25);
  return `${splitedName[0]}-${new Date().getTime()}.${filtType}`;
};

export const updateOrAddToList = (list: ImageUpload[], newObj: ImageUpload) => {
  let found = false;
  for (let i = 0; i < list.length; i++) {
    if (list[i].publicUrl === newObj.publicUrl) {
      list[i] = newObj;
      found = true;
      break;
    }
  }
  if (!found) {
    list.push(newObj);
  }
  return list;
};
