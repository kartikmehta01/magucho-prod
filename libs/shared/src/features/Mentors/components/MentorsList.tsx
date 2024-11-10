'use client';

import { useState, useEffect, useCallback } from 'react';
import { MentorTableHeaders } from './Column';
import { Table } from '../../../components/Table';
import { IMentorResp } from '../types/index';
import { Button } from 'react-bootstrap';
import AddMentorModal from './AddMentorModal';
import { useGetMentorsQuery } from '../../../store/apiServices/mentorApi';

export default function MentorsList() {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [refetch, setRefetch] = useState(false);
  
  // Use RTK Query hook to fetch mentors
  const { data: mentors = [], isLoading, refetch: refetchMentors } = useGetMentorsQuery();

  // Refetch when refetch state changes
  useEffect(() => {
    if (refetch) {
      refetchMentors();
      setRefetch(false);
    }
  }, [refetch, refetchMentors]);

  const handleShowModal = useCallback(() => {
    setShowModal(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setShowModal(false);
  }, []);

  return (
    <div className="position-relative">
      <div className="ml-auto header-with-btn mb-4">
        <Button
          variant="primary"
          type="button"
          className="me-2 absolute-btn"
          onClick={handleShowModal}
        >
          Add mentor
        </Button>
      </div>
      
      <Table
        columns={MentorTableHeaders}
        rows={mentors}
        isLoading={isLoading}
      />

      <AddMentorModal
        show={showModal}
        onHide={handleCloseModal}
        updateRefetch={setRefetch}
      />
    </div>
  );
} 
