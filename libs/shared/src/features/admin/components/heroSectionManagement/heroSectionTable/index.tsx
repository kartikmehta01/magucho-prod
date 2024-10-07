import { Table } from '@/components/Table';
import {
  useDeleteHeroSectionMutation,
  useGetHeroSectionListMutation,
} from '@/service/adminApiServices/heroSectionManagement';
import ConfirmationModal from '@/components/ConfirmationModal';
import {
  HeroSectionItem,
  HeroSectionManagementAction,
} from '@/features/admin/types';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AssetFilter,
  FilterPrefix,
  PageInfo,
  SortOrder,
  TableFilterStoreType,
  TableSortValueType,
} from '@/types';
import usePagination from '@/features/pagination/hooks/usePagination';
import useResponse from 'hooks/useResponse';
import PaginationList from '@/features/pagination/components/PaginationList';
import { HeroSectionHeaders } from './Column';
import { ConvertToFiltersType } from '@/components/Table/TableFilters';
import Link from 'next/link';
import { ButtonTexts, HERO_SECTION_ACTIONS } from 'constants/static';
import { ADMIN_ENDPOINTS } from 'constants/endpoints';

const HeroSectionTable = () => {
  const [getHeroSectionList, response] = useGetHeroSectionListMutation();
  const [responsePageIfo, setResponsePageIfo] = useState<PageInfo>();
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [heroSectionData, setHeroSectionData] = useState<HeroSectionItem[]>([]);

  const [heroSection, setHeroSection] = useState<HeroSectionItem | null>(null);
  const [pendingAction, setPendingAction] =
    useState<HeroSectionManagementAction>(HeroSectionManagementAction.NONE);
  const [sortTableFilter, setSortTableFilter] = useState<TableSortValueType>(
    {},
  );
  const [filterValue, setFilterValue] = useState<TableFilterStoreType>({});

  const onSortChange = (name: keyof HeroSectionItem, order: SortOrder) => {
    if (order === SortOrder.none) {
      setSortTableFilter({});
      return;
    }
    setSortTableFilter({ [name]: order });
  };
  const onFilterChange = (name: keyof HeroSectionItem, val: string) => {
    setFilterValue((prevData) => {
      const updatedData = { ...prevData };
      if (
        (val === FilterPrefix || val === '') &&
        updatedData.hasOwnProperty(name)
      ) {
        delete updatedData[name];
      } else if (val === 'true' || val === 'false') {
        updatedData[name] = val === 'true' ? true : false;
      } else {
        updatedData[name] = val;
      }

      return updatedData;
    });
  };

  // Memorizing the arguments
  const filterArgs = useMemo(() => {
    const defaultFilters = {
      limit: 10,
      page: 1,
      ...(Object.keys(filterValue).length && {
        where: JSON.stringify(filterValue),
      }),
      ...(Object.keys(sortTableFilter).length && {
        sort: JSON.stringify([sortTableFilter]),
      }),
    };
    return defaultFilters;
  }, [filterValue, sortTableFilter]);

  //using pagination Hook
  const { setPageInfo, setFuncArgs, next, jump, prev } =
    usePagination<AssetFilter>(getHeroSectionList, filterArgs); // Pagination Hook returns

  //set arguments when filter changes
  useEffect(() => {
    setFuncArgs(filterArgs);
  }, [filterArgs]);

  const [deleteHeroSection, responseForDelete] = useDeleteHeroSectionMutation();

  const { data, isLoading } = useResponse({
    response,
    ShowErrorToast: true,
    isResponseOnly: true,
  });
  useEffect(() => {
    if (data && data?.data?.data) {
      setPageInfo(data?.data.pageInfo);
      setResponsePageIfo(data?.data.pageInfo);
      setHeroSectionData(data?.data.data);
    }
  }, [data]);

  const handleAction = useCallback(
    (
      action: HeroSectionManagementAction,
      heroSection: HeroSectionItem,
    ): void => {
      setPendingAction(action);
      setHeroSection(heroSection);
      handleDetails(action);
    },
    [],
  );
  const closeModal = useCallback((): void => {
    setPendingAction(HeroSectionManagementAction.NONE);
  }, []);

  const handleDetails = useCallback((action: string) => {
    switch (action) {
      case HeroSectionManagementAction.NONE:
        break;
      case HeroSectionManagementAction.DELETE:
        setTitle(HERO_SECTION_ACTIONS.DELETE.title);
        setContent(HERO_SECTION_ACTIONS.DELETE.content);
        break;
      default:
        break;
    }
  }, []);
  const handleSuccessCallback = useCallback(() => {
    getHeroSectionList(filterArgs);
    closeModal();
  }, [filterArgs]);
  const { isLoading: isLoadingDelete } = useResponse({
    response: responseForDelete,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallback,
  });
  const handlePendingAction = useCallback((): void => {
    switch (pendingAction) {
      case HeroSectionManagementAction.NONE:
        break;
      case HeroSectionManagementAction.DELETE:
        heroSection?.id && deleteHeroSection(heroSection?.id);
        break;
      default:
        break;
    }
  }, [pendingAction, heroSection]);

  return (
    <div>
      <div className="header-container header-with-btn mb-4">
        <h1 className="page-header">Hero Section Management</h1>
        <Link
          href={ADMIN_ENDPOINTS.HERO_SECTION.CREATE}
          className="btn btn-primary me-0"
        >
          <span className="icon">+</span>
          Create
        </Link>
      </div>
      <Table
        isLoading={isLoading}
        onFilterChange={onFilterChange}
        onSortChange={onSortChange}
        columns={HeroSectionHeaders}
        onAction={handleAction}
        rows={heroSectionData ?? []}
        sortFilter={sortTableFilter}
        appliedfilters={ConvertToFiltersType(filterValue)}
      />
      <ConfirmationModal
        onYes={() => handlePendingAction()}
        open={pendingAction === HeroSectionManagementAction.DELETE}
        onNoClick={closeModal}
        title={title}
        content={content}
        onClose={closeModal}
        YesButtonText={
          isLoadingDelete ? ButtonTexts.DELETING : ButtonTexts.DELETE
        }
        disabled={isLoadingDelete}
      />
      {responsePageIfo?.totalCount &&
      responsePageIfo.currentPage &&
      responsePageIfo.totalPage > 1 ? (
        <PaginationList
          totalCount={responsePageIfo?.totalCount}
          limit={responsePageIfo?.limit}
          siblingCount={1}
          currentPage={responsePageIfo?.currentPage}
          totalPage={responsePageIfo.totalPage}
          onNext={next}
          onPageChange={jump}
          onPrev={prev}
        />
      ) : null}
    </div>
  );
};

export default HeroSectionTable;
