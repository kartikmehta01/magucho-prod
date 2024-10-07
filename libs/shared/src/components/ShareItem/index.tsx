import { CLOSE_NORMAL, COPYCODE } from '@/assets/images';
import {
  FacebookIcon,
  FacebookShareButton,
  TwitterIcon,
  TwitterShareButton,
  WhatsappIcon,
  WhatsappShareButton,
} from 'react-share';
import { useCallback, useState } from 'react';

import { CopyToClipboard } from 'react-copy-to-clipboard';
import CustomImage from '../../elements/ImageWithPlaceholder';

type SharePageProps = {
  shareUrl: string;
  setShareUrl(text: string): void;
};

export const Share = ({ shareUrl, setShareUrl }: SharePageProps) => {
  const [showCopiedMessage, setShowCopiedMessage] = useState<boolean>(false);

  const showHideCopiedMessage = useCallback(() => {
    setShowCopiedMessage(true);
    setTimeout(function () {
      setShowCopiedMessage(false);
    }, 1000);
  }, []);

  return (
    <div className="share-container">
      <div className="share-header">
        <h4>Share this Product</h4>
        <div onClick={() => setShareUrl('')} className="close-btn">
          <CustomImage src={CLOSE_NORMAL} alt="Close" width={18} height={18} />
        </div>
      </div>
      <div className="share-body">
        <CopyToClipboard text={shareUrl} onCopy={showHideCopiedMessage}>
          <div className="copy-icon">
            <CustomImage
              src={COPYCODE}
              height={15}
              width={15}
              alt="copy code"
              className="copy-code"
            />
            {showCopiedMessage && <span>Copied!</span>}
          </div>
        </CopyToClipboard>
        <FacebookShareButton
          url={shareUrl}
          quote={`Check out what’s new at Magucho! `}
          title="Check out what’s new at Magucho! "
          hashtag="#magucho"
        >
          <FacebookIcon size={36} />
        </FacebookShareButton>
        <TwitterShareButton
          url={shareUrl}
          title="Check out what’s new at Magucho! "
        >
          <TwitterIcon size={36} />
        </TwitterShareButton>
        <WhatsappShareButton
          url={shareUrl}
          title="Check out what’s new at Magucho! "
        >
          <WhatsappIcon size={36} />
        </WhatsappShareButton>
      </div>
    </div>
  );
};
