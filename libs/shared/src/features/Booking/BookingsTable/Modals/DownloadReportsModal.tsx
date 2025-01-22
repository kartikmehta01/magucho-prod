import React from 'react';
import { Modal, Button } from '@/React-Bootstrap';
import { APIS_ENDPOINTS } from 'constants/endpoints';

interface DownloadReportsModalProps {
    show: boolean;
    onHide: () => void;
    downloadReport: (endpoint: string, type: string) => Promise<void>;
}

const DownloadReportsModal: React.FC<DownloadReportsModalProps> = ({
    show,
    onHide,
    downloadReport,
}) => {
    return (
        <Modal show={show} onHide={onHide} centered>
            <Modal.Header closeButton>
                <Modal.Title>Download Reports</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <div className="d-grid gap-2">
                    <Button
                        className="modal-btn w-100"
                        onClick={() => downloadReport(APIS_ENDPOINTS.bookingsReport, "bookings")}
                    >
                        Download Bookings Report
                    </Button>
                    <Button
                        className="modal-btn w-100"
                        onClick={() => downloadReport(APIS_ENDPOINTS.bookingsReport, "driveExperiences")}
                    >
                        Download Drive Experiences Report
                    </Button>
                    <Button
                        className="modal-btn w-100"
                        onClick={() => downloadReport(APIS_ENDPOINTS.combinedReport, "combined")}
                    >
                        Download Combined Report
                    </Button>
                </div>
            </Modal.Body>
        </Modal>
    );
};

export default DownloadReportsModal; 