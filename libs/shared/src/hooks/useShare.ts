interface IuseShareProps {
  pathName: string;
  baseUrl: string;
  callBack: (url: string) => void;
}

const useShare = ({ baseUrl, pathName, callBack }: IuseShareProps) => {
  const shareToSocial = async () => {
    if (navigator.share) {
      const shareData = {
        title: 'Check out what’s new at Magucho! ',
        text: 'Check out what’s new at Magucho! ',
        url: `${baseUrl}${pathName}`,
      };
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error('user cancled sharing', err);
      }
    } else {
      callBack(`${baseUrl}${pathName}`);
    }
  };
  return shareToSocial;
};
export default useShare;
