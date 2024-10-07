import * as Yup from 'yup';
import { MessageProvider, VALIDATIONS } from 'constants/validationSchema';
import { ExperienceManagementAction } from '../types';

export const ASSET_STATUS_CHANGE_VALIDATION = Yup.object().shape(
  {
    status: Yup.string().optional(),
    remarks: Yup.string().when('status', {
      is: (value: any) => value === ExperienceManagementAction.REVIEW_REQUESTED,
      then: () =>
        Yup.string()
          .required(MessageProvider({ required: true, key: 'Remarks' }))
          .min(
            VALIDATIONS.ASSET_STATUS_UPDATE.REMARKS.MIN,
            MessageProvider({
              minValue: VALIDATIONS.ASSET_STATUS_UPDATE.REMARKS.MIN,
            }),
          )
          .max(
            VALIDATIONS.ASSET_STATUS_UPDATE.REMARKS.MAX,
            MessageProvider({
              maxValue: VALIDATIONS.ASSET_STATUS_UPDATE.REMARKS.MAX,
            }),
          ),
      otherwise: () =>
        Yup.string().when(['remarks'], ([value]) => {
          if (value) {
            return Yup.string()
              .min(
                VALIDATIONS.ASSET_STATUS_UPDATE.REMARKS.MIN,
                MessageProvider({
                  minValue: VALIDATIONS.ASSET_STATUS_UPDATE.REMARKS.MIN,
                }),
              )
              .max(
                VALIDATIONS.ASSET_STATUS_UPDATE.REMARKS.MAX,
                MessageProvider({
                  maxValue: VALIDATIONS.ASSET_STATUS_UPDATE.REMARKS.MAX,
                }),
              );
          } else {
            return Yup.string().optional();
          }
        }),
    }),
  },
  [['remarks', 'remarks']],
);
