import { ColumnDefinition, ColumnType } from '@/types';
import { CertificateItem } from '../../types';
import PdfDownloader from '../../../../components/PdfDownloader';
import Icon from '@/components/Icon';
export const CertificateTableHeaders: ReadonlyArray<
  ColumnDefinition<CertificateItem>
> = [
  {
    name: 'certificateNumber',
    label: 'Certificate Id',
    width: '25%',
    type: ColumnType.text,
  },
  {
    name: 'fullName',
    label: 'Full Name',
    width: '25%',
    type: ColumnType.text,
  },
  {
    name: 'createdAt',
    label: 'Issued On',
    width: '25%',
    type: ColumnType.date,
    isTime: true,
  },
  {
    name: 'id',
    label: 'Download',
    width: '25%',
    isShowTooltip: false,
    type: ColumnType.custom,
    render: (item: CertificateItem) => {
      return item.isDownloadable && item?.fileName && item?.basePath ? (
        <PdfDownloader
          fileName={item?.fileName}
          basePath={item?.basePath}
          reactElement={<Icon name="download" height={22} width={22} />}
        />
      ) : null;
    },
  },
];
