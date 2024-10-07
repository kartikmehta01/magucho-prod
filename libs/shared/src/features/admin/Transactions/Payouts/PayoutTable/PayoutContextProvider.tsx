import { ContextType, Row } from '@/features/admin/types';
import React, { createContext, useState, useContext, useCallback } from 'react';

const initialRows: Row[] = []; // initial value for allRows

export const PayoutContext = createContext<ContextType | undefined>(undefined);

export const useCustomContext = () => {
  const context = useContext(PayoutContext);
  if (!context) {
    throw new Error(
      'useCustomContext must be used within a CustomContextProvider',
    );
  }
  return context;
};

export const PayoutContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [allRows, setAllRows] = useState<Row[]>(initialRows);
  const [totalLength, setTotalLength] = useState<number>(0);

  const handleAddAll = useCallback((data: Row[]) => {
    setAllRows(data);
  }, []);

  const handleLength = useCallback((length: number) => {
    setTotalLength(length);
  }, []);

  const handleDeleteAll = useCallback(() => {
    setAllRows([]);
  }, []);

  const handleDelete = useCallback(
    (rowId: string, rowType: string) => {
      setAllRows((prevRows) =>
        prevRows.filter((row) => row.id !== rowId || row.type !== rowType),
      );
    },
    [allRows],
  );

  const handleAdd = useCallback(
    (newRow: Row) => {
      setAllRows([...allRows, newRow]);
    },
    [allRows],
  );

  return (
    <PayoutContext.Provider
      value={{
        allRows,
        totalLength,
        handleAddAll,
        handleDeleteAll,
        handleDelete,
        handleAdd,
        handleLength,
      }}
    >
      {children}
    </PayoutContext.Provider>
  );
};
