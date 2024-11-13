'use client';

import { useState, useEffect, useCallback } from 'react';
import { MentorTableHeaders } from './Column';
import { Table } from '../../../components/Table';
import { MentorResp } from '../types/index';
import { Button } from 'react-bootstrap';
import AddMentorModal from './AddMentorModal';
import { Response } from '@/types';
import { useGetMentorsMutation } from '../../../store/apiServices/mentorApi';
import { MentorActionMenu } from './MentorActionMenu';

export default function MentorsList() {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [refetch, setRefetch] = useState(false);
  const [selectedMentor, setSelectedMentor] = useState<MentorResp | null>(null);
  
  const [getMentors, { data, isLoading, error }] = useGetMentorsMutation();

  useEffect(() => {
    getMentors({
      page: 1,
      limit: 10
    }).then((response) => {
      if ('data' in response) {
        console.log('Mentors response:', response.data?.data);
      }
      setRefetch(false);
    }).catch((err) => {
      console.error('Error fetching mentors:', err);
    });
  }, [getMentors, refetch]);

  const handleShowModal = useCallback((mentor?: MentorResp) => {
    if (mentor) {
      setSelectedMentor(mentor);
    } else {
      setSelectedMentor(null);
    }
    setShowModal(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setShowModal(false);
    setSelectedMentor(null);
  }, []);

  const handleEdit = useCallback((mentor: MentorResp) => {
    handleShowModal(mentor);
  }, [handleShowModal]);

  const columns = MentorTableHeaders.map(col => {
    if (col.name === 'id') {
      return {
        ...col,
        render: (item: MentorResp): React.ReactNode => {
          return <MentorActionMenu mentor={item} onEdit={handleEdit} />;
        },
      };
    }
    return col;
  });

  return (
    <div className="position-relative">
      <div className="ml-auto header-with-btn mb-4">
        <Button
          variant="primary"
          type="button"
          className="me-2 absolute-btn"
          onClick={() => handleShowModal()}
        >
          Add mentor
        </Button>
      </div>
      
      {error && <div className="alert alert-danger">Error loading mentors</div>}
      
      <Table
        columns={columns}
        rows={Array.isArray(data?.data) ? data.data : []}
        isLoading={isLoading}
      />

      <AddMentorModal
        show={showModal}
        onHide={handleCloseModal}
        updateRefetch={setRefetch}
        mentor={selectedMentor}
      />
    </div>
  );
} 
