'use client';

import { BOOKMARK, BOOKMARKFILLED } from '@/assets/images';
import {
  Dispatch,
  SetStateAction,
  useCallback,
  useEffect,
  useState,
} from 'react';
import {
  useAddWishlistItemMutation,
  useDeleteWishlistItemMutation,
  useGetFilteredWishlistItemsMutation,
} from '@/service/wishlistApi';

import { APIS_ENDPOINTS } from 'constants/endpoints';
import { AssestTypes } from 'types/asset';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import Link from 'next/link';
import { refetchServerCalls } from 'serverActions';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';
import useResponse from 'hooks/useResponse';
import { setModalName } from '@/segments/modal.Slice';
import { ModalName } from '@/types';
import { Tooltip as ReactTooltip } from 'react-tooltip';
interface BookmarkButtonProps {
  typeOfAsset?: AssestTypes;
  Refetch?: Dispatch<SetStateAction<string>>;
  refetchContent?: string;
  isDetails?: boolean;
  isDesktop?: boolean;
  isWishlisted?: boolean;
  slug?: string;
  id?: string;
  disableActions?: boolean;
}

const BookmarkButton = ({
  typeOfAsset,
  Refetch,
  refetchContent,
  isDetails = false,
  isWishlisted,
  isDesktop = true,
  slug,
  id,
  disableActions = false,
}: BookmarkButtonProps) => {
  const [getFilteredWishlist, response] = useGetFilteredWishlistItemsMutation();
  const [addWishlistItem, responseAdd] = useAddWishlistItemMutation();
  const [isWishlistedState, setIsWishlisted] = useState<boolean>();

  const { isLoggedIn } = useAppSelector((state) => state.loggedInUser);
  const [deleteWishlistItem, responseDelete] = useDeleteWishlistItemMutation();

  const { data } = useResponse({
    response: response,
  });
  const dispatch = useAppDispatch();
  const showModal = useCallback(
    (modalName: ModalName): void => {
      dispatch(setModalName(modalName));
    },
    [dispatch],
  );

  useEffect(() => {
    if (!isLoggedIn) {
      setIsWishlisted(false);
    } else {
      setIsWishlisted(isWishlisted ?? false);
    }
  }, [isWishlisted, isLoggedIn]);

  const hanldeWishlist = useCallback(
    (e: any) => {
      e.preventDefault();
      if (disableActions) return;
      const apiEndpoints = {
        experience: APIS_ENDPOINTS.wishList.experiences.HOME,
        product: APIS_ENDPOINTS.wishList.products.HOME,
        training: APIS_ENDPOINTS.wishList.trainings.HOME,
      };
      let url = '';
      const selectedEndpoint = apiEndpoints[typeOfAsset as AssestTypes];
      if (slug && selectedEndpoint) {
        url = selectedEndpoint.replace(':slug', slug);
      }

      if (!isLoggedIn) {
        showModal(ModalName.SIGNIN_MODAL);
        return;
      } else if (id && isWishlistedState && isLoggedIn) {
        deleteWishlistItem({ url });
        setIsWishlisted(false);
      } else if (id && isLoggedIn) {
        setIsWishlisted(true);
        addWishlistItem({ url });
      }
    },
    [isLoggedIn, id, slug, refetchContent, isWishlistedState, disableActions],
  );

  useEffect(() => {
    if (Refetch && (responseAdd.isSuccess || responseDelete.isSuccess)) {
      Refetch(`${id}${refetchContent}1`);
      refetchServerCalls(`${typeOfAsset}-${slug}`);
    }
    if (isDetails && (responseAdd.isSuccess || responseDelete.isSuccess)) {
      refetchServerCalls(`${typeOfAsset}-${slug}`);
    }
  }, [Refetch, responseAdd, responseDelete]);

  useEffect(() => {
    if (isLoggedIn && isDetails && typeOfAsset && id) {
      getFilteredWishlist({
        assetType: typeOfAsset,
        assetId: id,
      });
    }
  }, []);

  useEffect(() => {
    if (isDetails && data && data.length > 0) {
      setIsWishlisted(true);
    } else if (isDetails) {
      setIsWishlisted(false);
    }
  }, [data]);

  if (isDetails) {
    return (
      <Link data-tooltip-id={id} href={'#'} onClick={hanldeWishlist}>
        <ImageWithPlaceholder
          src={isWishlistedState ? BOOKMARKFILLED : BOOKMARK}
          alt="Bookmark"
          width={24}
          height={24}
        />
        <ReactTooltip
          className="z-9"
          clickable={true}
          place="top"
          id={id}
          content={`Click to ${isWishlistedState ? 'remove' : 'add'} this ${typeOfAsset ?? ''} ${isWishlistedState ? 'from' : 'to'} your wishlist${isWishlistedState ? '.' : ' for easy access later.'}`}
        />
        {isDesktop && <span> Save</span>}
      </Link>
    );
  }
  return (
    <div className="bookmark-btn" onClick={hanldeWishlist}>
      <ImageWithPlaceholder
        src={isWishlistedState ? BOOKMARKFILLED : BOOKMARK}
        alt="Bookmark"
        width={19}
        height={19}
      />
    </div>
  );
};

export default BookmarkButton;
