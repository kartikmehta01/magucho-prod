import { Button, Modal, Form, Row, Col } from '@/React-Bootstrap';
import { memo, useCallback, useState, useEffect } from 'react';
import { useGetFilteredProductsMutation } from '../../../../../store/apiServices/productApi';
import { useGetInventoryIdentifiersQuery } from '../../../../../store/apiServices/vendorInventoryApi';
import { useCreateManualBookingMutation } from '../../../../../store/apiServices/bookingApi';
import { toast } from 'react-toastify';
import * as Yup from 'yup';
import { CreateManualBookingDto } from '@/features/Booking/types';
import { useGetVendorsMutation, VendorResp } from '../../../../../store/apiServices/vendorApi';
import { useFetchInventoryItemsMutation } from '../../../../../store/apiServices/vendorInventoryApi';
import { InventoryItem } from '@/features/AssetDetails/types';
import moment from 'moment';

const SLOT_TYPES = {
    MORNING: {
        label: 'Morning Slot',
        from: '04:30:00',
        to: '07:30:00',
        pickupRange: {
            start: 8,
            end: 12,
        }
    },
    EVENING: {
        label: 'Evening Slot',
        from: '09:30:00',
        to: '12:30:00',
        pickupRange: {
            start: 13,
            end: 19,
        }
    }
};

const validationSchemas = {
    experienceAndQuantity: Yup.object().shape({
        productId: Yup.string().required('Product is required'),
        scheduledFrom: Yup.date().required('Booking date is required'),
        scheduledTo: Yup.date().required('Booking date is required'),
        identifier: Yup.string().when('$autoAssignProduct', (autoAssign: any, schema: any) => 
            autoAssign ? schema : schema.required('Inventory item is required')
        ),
        pickupTime: Yup.string().required('Time slot is required'),
        vendorId: Yup.string().when('$autoAssignProduct', (autoAssign: any, schema: any) => 
            autoAssign ? schema : schema.required('Vendor is required')
        ),
    }),
    deliveryLocation: Yup.object().shape({
        city: Yup.string().required('City is required'),
        country: Yup.string().required('Country is required'),
        state: Yup.string().required('State is required'),
        address: Yup.string().required('Address is required'),
        pincode: Yup.string().required('Pincode is required'),
    }),
    userDetails: Yup.object().shape({
        guestName: Yup.string().required('Guest name is required'),
        guestEmail: Yup.string().email('Invalid email').required('Guest email is required'),
        guestMobile: Yup.string().required('Guest mobile is required'),
    }),
};

type CreateManualBookingModalProps = {
    show: boolean;
    onHide: () => void;
    updateRefetch: () => void;
};

interface FormData {
    experienceAndQuantity: {
        productId: string;
        vendorId: string;
        scheduledFrom: Date;
        scheduledTo: Date;
        identifier: string;
        pickupTime: string;
    };
    deliveryLocation: {
        city: string;
        country: string;
        state: string;
        address: string;
        pincode: string;
    };
    userDetails: {
        guestName: string;
        guestEmail: string;
        guestMobile: string;
    };
    slotType: string;
    autoAssignProduct: boolean;
    campaignCode: string;
}

const initialFormState: FormData = {
    experienceAndQuantity: {
        productId: '',
        vendorId: '',
        scheduledFrom: new Date(),
        scheduledTo: new Date(),
        identifier: '',
        pickupTime: '',
    },
    deliveryLocation: {
        city: '',
        country: 'India',
        state: '',
        address: '',
        pincode: '',
    },
    userDetails: {
        guestName: '',
        guestEmail: '',
        guestMobile: '',
    },
    slotType: '',
    autoAssignProduct: false,
    campaignCode: ''
};

const CreateManualBookingModal = memo(({ show, onHide, updateRefetch }: CreateManualBookingModalProps) => {
    const [activeStep, setActiveStep] = useState(0);
    const [errors, setErrors] = useState<any>({});
    const [formData, setFormData] = useState<FormData>(initialFormState);

    const [getProducts, { data: products, isLoading: isLoadingProducts }] = useGetFilteredProductsMutation();
    const { data: identifiers, isLoading: isLoadingIdentifiers } = useGetInventoryIdentifiersQuery(
        { productId: formData.experienceAndQuantity.productId, vendorId: formData.experienceAndQuantity.vendorId },
        { skip: !formData.experienceAndQuantity.productId || !formData.experienceAndQuantity.vendorId }
    );
    const [createBooking, { isLoading: isCreating }] = useCreateManualBookingMutation();

    const [vendors, setVendors] = useState<VendorResp[]>([]);
    const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([]);

    const [getVendors] = useGetVendorsMutation();
    const [fetchInventoryItems] = useFetchInventoryItemsMutation();

    useEffect(() => {
        if (show) {
            getProducts({});
        }
    }, [show, getProducts]);

    useEffect(() => {
        if (show) {
            getVendors({ limit: 10000 })
                .unwrap()
                .then((response) => {
                    setVendors(response.data || []);
                });
        }
    }, [show, getVendors]);

    useEffect(() => {
        const { vendorId, productId } = formData.experienceAndQuantity;
        if (vendorId && productId) {
            fetchInventoryItems({
                where: JSON.stringify({ vendorId, productId }),
                limit: 100
            })
                .unwrap()
                .then((response) => {
                    setInventoryItems(response.data || []);
                });
        }
    }, [formData.experienceAndQuantity.vendorId, formData.experienceAndQuantity.productId, fetchInventoryItems]);

    const validateStep = async (step: number) => {
        try {
            const section = ['userDetails', 'experienceAndQuantity'][step];
            await validationSchemas[section as keyof typeof validationSchemas].validate(
                formData[section as keyof CreateManualBookingDto], 
                { 
                    abortEarly: false,
                    context: { autoAssignProduct: formData.autoAssignProduct }
                }
            );
            setErrors({});
            return true;
        } catch (err) {
            if (err instanceof Yup.ValidationError) {
                const newErrors: any = {};
                err.inner.forEach((error: any) => {
                    if (error.path) {
                        newErrors[error.path] = error.message;
                    }
                });
                setErrors(newErrors);
            }
            return false;
        }
    };

    const resetForm = () => {
        setFormData(initialFormState);
        setActiveStep(0);
        setErrors({});
    };

    const handleNext = async () => {
        const isValid = await validateStep(activeStep);
        if (!isValid) return;

        if (activeStep < 1) {
            setActiveStep(prev => prev + 1);
        } else {
            try {
                const submissionData = {
                    ...formData,
                    deliveryLocation: {
                        ...formData.deliveryLocation,
                        country: 'India',
                    },
                    experienceAndQuantity: {
                        ...formData.experienceAndQuantity,
                        ...(formData.autoAssignProduct && {
                            vendorId: undefined,
                            identifier: undefined
                        })
                    },
                    slotType: "time-slot",
                };
                
                await createBooking(submissionData).unwrap();
                toast.success('Booking created successfully');
                updateRefetch();
                resetForm();
                onHide();
            } catch (error: any) {
                toast.error(error?.data?.message || 'Failed to create booking');
            }
        }
    };

    useEffect(() => {
        if (!show) {
            resetForm();
        }
    }, [show]);

    const renderExperienceSection = () => (
        <>
            <Form.Group className="mb-3">
                <Form.Label>Product</Form.Label>
                <Form.Select
                    value={formData.experienceAndQuantity.productId}
                    onChange={(e) => setFormData(prev => ({
                        ...prev,
                        experienceAndQuantity: {
                            ...prev.experienceAndQuantity,
                            productId: e.target.value,
                            identifier: ''
                        }
                    }))}
                    isInvalid={!!errors.productId}
                >
                    <option value="">Select Product</option>
                    {products?.data?.map(product => (
                        <option key={product.id} value={product.id}>
                            {product.name}
                        </option>
                    ))}
                </Form.Select>
                {errors.productId && <Form.Control.Feedback type="invalid">{errors.productId}</Form.Control.Feedback>}
            </Form.Group>

            <Row className="mb-3">
                <Col md={6}>
                    <Form.Group>
                        <Form.Label>Booking Date</Form.Label>
                        <Form.Control
                            type="date"
                            value={moment(formData.experienceAndQuantity.scheduledFrom).format('YYYY-MM-DD')}
                            onChange={(e) => {
                                const selectedDate = moment(e.target.value).format('YYYY-MM-DD');
                                const currentSlot = formData.slotType;
                                
                                let fromDateTime: moment.Moment, toDateTime: moment.Moment;
                                
                                if (currentSlot && SLOT_TYPES[currentSlot as keyof typeof SLOT_TYPES]) {
                                    fromDateTime = moment.utc(`${selectedDate} ${SLOT_TYPES[currentSlot as keyof typeof SLOT_TYPES].from}`, 'YYYY-MM-DD HH:mm:ss');
                                    toDateTime = moment.utc(`${selectedDate} ${SLOT_TYPES[currentSlot as keyof typeof SLOT_TYPES].to}`, 'YYYY-MM-DD HH:mm:ss');
                                } else {
                                    fromDateTime = moment.utc(selectedDate).startOf('day');
                                    toDateTime = moment.utc(selectedDate).startOf('day');
                                }

                                setFormData(prev => ({
                                    ...prev,
                                    experienceAndQuantity: {
                                        ...prev.experienceAndQuantity,
                                        scheduledFrom: fromDateTime.toDate(),
                                        scheduledTo: toDateTime.toDate(),
                                        pickupTime: currentSlot ? prev.experienceAndQuantity.pickupTime : ''
                                    }
                                }));
                            }}
                            min={moment().format('YYYY-MM-DD')}
                            isInvalid={!!errors.scheduledFrom}
                        />
                        {errors.scheduledFrom && <Form.Control.Feedback type="invalid">{errors.scheduledFrom}</Form.Control.Feedback>}
                    </Form.Group>
                </Col>
                <Col md={6}>
                    <Form.Group>
                        <Form.Label>Time Slot</Form.Label>
                        <Form.Select
                            value={formData.slotType}
                            onChange={(e) => {
                                const selectedSlot = e.target.value as keyof typeof SLOT_TYPES;
                                if (!selectedSlot) {
                                    return;
                                }

                                const selectedDate = moment(formData.experienceAndQuantity.scheduledFrom).format('YYYY-MM-DD');
                                
                                const fromDateTime = moment.utc(`${selectedDate} ${SLOT_TYPES[selectedSlot].from}`, 'YYYY-MM-DD HH:mm:ss');
                                const toDateTime = moment.utc(`${selectedDate} ${SLOT_TYPES[selectedSlot].to}`, 'YYYY-MM-DD HH:mm:ss');

                                const initialPickupTime = moment()
                                    .hour(SLOT_TYPES[selectedSlot].pickupRange.start)
                                    .minute(0)
                                    .second(0)
                                    .format('HH:mm:ss');

                                setFormData(prev => ({
                                    ...prev,
                                    slotType: selectedSlot,
                                    experienceAndQuantity: {
                                        ...prev.experienceAndQuantity,
                                        scheduledFrom: fromDateTime.toDate(),
                                        scheduledTo: toDateTime.toDate(),
                                        pickupTime: initialPickupTime
                                    }
                                }));
                            }}
                            isInvalid={!!errors.pickupTime}
                        >
                            <option value="">Select Time Slot</option>
                            <option value="MORNING">{SLOT_TYPES.MORNING.label}</option>
                            <option value="EVENING">{SLOT_TYPES.EVENING.label}</option>
                        </Form.Select>
                        {errors.pickupTime && <Form.Control.Feedback type="invalid">{errors.pickupTime}</Form.Control.Feedback>}
                    </Form.Group>
                </Col>
            </Row>

            {formData.slotType && (
                <Col md={12} className="mb-4">
                    <Form.Group>
                        <Form.Label>Pickup Time</Form.Label>
                        <Row>
                            <Col md={4}>
                                <Form.Select
                                    value={moment(formData.experienceAndQuantity.pickupTime, 'HH:mm:ss').format('hh')}
                                    onChange={(e) => {
                                        const currentTime = moment(formData.experienceAndQuantity.pickupTime, 'HH:mm:ss');
                                        const newTime = currentTime
                                            .hour(parseInt(e.target.value) + 
                                                (currentTime.format('A') === 'PM' && e.target.value !== '12' ? 12 : 0))
                                            .format('HH:mm:ss');
                                        
                                        setFormData(prev => ({
                                            ...prev,
                                            experienceAndQuantity: {
                                                ...prev.experienceAndQuantity,
                                                pickupTime: newTime
                                            }
                                        }));
                                    }}
                                >
                                    {Array.from({ length: 12 }, (_, i) => {
                                        const hour = i + 1;
                                        const slot = SLOT_TYPES[formData.slotType as keyof typeof SLOT_TYPES];
                                        const hourValue = hour + (moment(formData.experienceAndQuantity.pickupTime, 'HH:mm:ss').format('A') === 'PM' && hour !== 12 ? 12 : 0);
                                        
                                        if (hourValue >= slot.pickupRange.start && hourValue <= slot.pickupRange.end) {
                                            return (
                                                <option key={hour} value={hour.toString().padStart(2, '0')}>
                                                    {hour.toString().padStart(2, '0')}
                                                </option>
                                            );
                                        }
                                        return null;
                                    })}
                                </Form.Select>
                            </Col>
                            <Col md={4}>
                                <Form.Select
                                    value={moment(formData.experienceAndQuantity.pickupTime, 'HH:mm:ss').format('mm')}
                                    onChange={(e) => {
                                        const currentTime = moment(formData.experienceAndQuantity.pickupTime, 'HH:mm:ss');
                                        const newTime = currentTime.minute(parseInt(e.target.value)).format('HH:mm:ss');
                                        
                                        setFormData(prev => ({
                                            ...prev,
                                            experienceAndQuantity: {
                                                ...prev.experienceAndQuantity,
                                                pickupTime: newTime
                                            }
                                        }));
                                    }}
                                >
                                    {['00', '15', '30', '45'].map(minute => (
                                        <option key={minute} value={minute}>
                                            {minute}
                                        </option>
                                    ))}
                                </Form.Select>
                            </Col>
                            <Col md={4}>
                                <Form.Select
                                    value={moment(formData.experienceAndQuantity.pickupTime, 'HH:mm:ss').format('A')}
                                    onChange={(e) => {
                                        const currentTime = moment(formData.experienceAndQuantity.pickupTime, 'HH:mm:ss');
                                        const currentHour = currentTime.hour();
                                        const isPM = e.target.value === 'PM';
                                        
                                        let newHour = currentHour;
                                        if (isPM && currentHour < 12) {
                                            newHour += 12;
                                        } else if (!isPM && currentHour >= 12) {
                                            newHour -= 12;
                                        }
                                        
                                        const newTime = currentTime.hour(newHour).format('HH:mm:ss');
                                        
                                        setFormData(prev => ({
                                            ...prev,
                                            experienceAndQuantity: {
                                                ...prev.experienceAndQuantity,
                                                pickupTime: newTime
                                            }
                                        }));
                                    }}
                                >
                                    <option value="AM">AM</option>
                                    <option value="PM">PM</option>
                                </Form.Select>
                            </Col>
                        </Row>
                    </Form.Group>
                </Col>
            )}

            <Form.Group className="mb-4">
                <Form.Check
                    type="checkbox"
                    id="autoAssignProduct"
                    label="Auto-assign vendor and inventory"
                    checked={formData.autoAssignProduct}
                    onChange={(e) => {
                        setFormData(prev => ({
                            ...prev,
                            autoAssignProduct: e.target.checked,
                            experienceAndQuantity: {
                                ...prev.experienceAndQuantity,
                                vendorId: e.target.checked ? '' : prev.experienceAndQuantity.vendorId,
                                identifier: e.target.checked ? '' : prev.experienceAndQuantity.identifier
                            }
                        }));
                    }}
                />
            </Form.Group>

            {!formData.autoAssignProduct && (
                <>
                    <Form.Group className="mb-3">
                        <Form.Label>Vendor</Form.Label>
                        <Form.Select
                            value={formData.experienceAndQuantity.vendorId}
                            onChange={(e) => setFormData(prev => ({
                                ...prev,
                                experienceAndQuantity: {
                                    ...prev.experienceAndQuantity,
                                    vendorId: e.target.value,
                                    identifier: ''
                                }
                            }))}
                            isInvalid={!!errors.vendorId}
                        >
                            <option value="">Select Vendor</option>
                            {vendors?.map(vendor => (
                                <option key={vendor.id} value={vendor.id}>
                                    {vendor.fullName}
                                </option>
                            ))}
                        </Form.Select>
                        {errors.vendorId && <Form.Control.Feedback type="invalid">{errors.vendorId}</Form.Control.Feedback>}
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Inventory Item</Form.Label>
                        <Form.Select
                            value={formData.experienceAndQuantity.identifier}
                            onChange={(e) => setFormData(prev => ({
                                ...prev,
                                experienceAndQuantity: {
                                    ...prev.experienceAndQuantity,
                                    identifier: e.target.value
                                }
                            }))}
                            isInvalid={!!errors.identifier}
                            disabled={!formData.experienceAndQuantity.productId}
                        >
                            <option value="">Select Inventory Item</option>
                            {inventoryItems?.map(item => (
                                <option key={item.id} value={item.identifier}>
                                    {item.identifier}
                                </option>
                            ))}
                        </Form.Select>
                        {errors.identifier && <Form.Control.Feedback type="invalid">{errors.identifier}</Form.Control.Feedback>}
                    </Form.Group>
                </>
            )}
        </>
    );

    const renderDeliverySection = () => (
        <>
            <Form.Group className="mb-3">
                <Form.Label>Address</Form.Label>
                <Form.Control
                    as="textarea"
                    rows={3}
                    value={formData.deliveryLocation.address}
                    onChange={(e) => setFormData(prev => ({
                        ...prev,
                        deliveryLocation: {
                            ...prev.deliveryLocation,
                            address: e.target.value
                        }
                    }))}
                    isInvalid={!!errors.address}
                />
                {errors.address && <Form.Control.Feedback type="invalid">{errors.address}</Form.Control.Feedback>}
            </Form.Group>

            <Row>
                <Col md={6}>
                    <Form.Group className="mb-3">
                        <Form.Label>City</Form.Label>
                        <Form.Control
                            type="text"
                            value={formData.deliveryLocation.city}
                            onChange={(e) => setFormData(prev => ({
                                ...prev,
                                deliveryLocation: {
                                    ...prev.deliveryLocation,
                                    city: e.target.value
                                }
                            }))}
                            isInvalid={!!errors.city}
                        />
                        {errors.city && <Form.Control.Feedback type="invalid">{errors.city}</Form.Control.Feedback>}
                    </Form.Group>
                </Col>
                <Col md={6}>
                    <Form.Group className="mb-3">
                        <Form.Label>State</Form.Label>
                        <Form.Control
                            type="text"
                            value={formData.deliveryLocation.state}
                            onChange={(e) => setFormData(prev => ({
                                ...prev,
                                deliveryLocation: {
                                    ...prev.deliveryLocation,
                                    state: e.target.value
                                }
                            }))}
                            isInvalid={!!errors.state}
                        />
                        {errors.state && <Form.Control.Feedback type="invalid">{errors.state}</Form.Control.Feedback>}
                    </Form.Group>
                </Col>
            </Row>

            <Row>
                <Col md={6}>
                    <Form.Group className="mb-3">
                        <Form.Label>Pincode</Form.Label>
                        <Form.Control
                            type="text"
                            value={formData.deliveryLocation.pincode}
                            onChange={(e) => setFormData(prev => ({
                                ...prev,
                                deliveryLocation: {
                                    ...prev.deliveryLocation,
                                    pincode: e.target.value
                                }
                            }))}
                            isInvalid={!!errors.pincode}
                        />
                        {errors.pincode && <Form.Control.Feedback type="invalid">{errors.pincode}</Form.Control.Feedback>}
                    </Form.Group>
                </Col>
                <Col md={6}>
                    <Form.Group className="mb-3">
                        <Form.Label>Country</Form.Label>
                        <Form.Control
                            type="text"
                            value="India"
                            disabled
                        />
                    </Form.Group>
                </Col>
            </Row>
        </>
    );

    const renderUserDetailsSection = () => (
        <>
            <Form.Group className="mb-3">
                <Form.Label>Guest Name</Form.Label>
                <Form.Control
                    type="text"
                    value={formData.userDetails.guestName}
                    onChange={(e) => setFormData(prev => ({
                        ...prev,
                        userDetails: {
                            ...prev.userDetails,
                            guestName: e.target.value
                        }
                    }))}
                    isInvalid={!!errors.guestName}
                />
                {errors.guestName && <Form.Control.Feedback type="invalid">{errors.guestName}</Form.Control.Feedback>}
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>Guest Email</Form.Label>
                <Form.Control
                    type="email"
                    value={formData.userDetails.guestEmail}
                    onChange={(e) => setFormData(prev => ({
                        ...prev,
                        userDetails: {
                            ...prev.userDetails,
                            guestEmail: e.target.value
                        }
                    }))}
                    isInvalid={!!errors.guestEmail}
                />
                {errors.guestEmail && <Form.Control.Feedback type="invalid">{errors.guestEmail}</Form.Control.Feedback>}
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>Guest Mobile</Form.Label>
                <Form.Control
                    type="tel"
                    value={formData.userDetails.guestMobile}
                    onChange={(e) => setFormData(prev => ({
                        ...prev,
                        userDetails: {
                            ...prev.userDetails,
                            guestMobile: e.target.value
                        }
                    }))}
                    isInvalid={!!errors.guestMobile}
                />
                {errors.guestMobile && <Form.Control.Feedback type="invalid">{errors.guestMobile}</Form.Control.Feedback>}
            </Form.Group>

            <Form.Group className="mb-3">
                <Form.Label>Campaign Code</Form.Label>
                <Form.Control
                    type="text"
                    value={formData.campaignCode}
                    onChange={(e) => setFormData(prev => ({
                        ...prev,
                        campaignCode: e.target.value.toUpperCase()
                    }))}
                    style={{ textTransform: 'uppercase' }}
                />
            </Form.Group>
        </>
    );

    const validateStep2 = () => {
        const newErrors: { [key: string]: string } = {};
        
        if (!formData.userDetails.guestName) {
            newErrors.guestName = 'Guest name is required';
        }
        
        if (!formData.userDetails.guestEmail) {
            newErrors.guestEmail = 'Guest email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.userDetails.guestEmail)) {
            newErrors.guestEmail = 'Please enter a valid email';
        }
        
        if (!formData.userDetails.guestMobile) {
            newErrors.guestMobile = 'Guest mobile is required';
        } else if (!/^\d{10}$/.test(formData.userDetails.guestMobile)) {
            newErrors.guestMobile = 'Please enter a valid 10-digit mobile number';
        }
        
        if (!formData.deliveryLocation.address) {
            newErrors.address = 'Address is required';
        }
        
        if (!formData.deliveryLocation.city) {
            newErrors.city = 'City is required';
        }
        
        if (!formData.deliveryLocation.state) {
            newErrors.state = 'State is required';
        }
        
        if (!formData.deliveryLocation.pincode) {
            newErrors.pincode = 'Pincode is required';
        } else if (!/^\d{6}$/.test(formData.deliveryLocation.pincode)) {
            newErrors.pincode = 'Please enter a valid 6-digit pincode';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    return (
        <Modal
            show={show}
            onHide={onHide}
            size="lg"
            centered
            className="manual-booking-modal"
        >
            <Modal.Header closeButton>
                <Modal.Title>
                    {activeStep === 0 ? 'Customer Details' : 'Select Product & Time Slot'}
                </Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    {activeStep === 0 ? (
                        <>
                            <div className="mb-4">
                                <h5 className="border-bottom pb-2">Guest Information</h5>
                                {renderUserDetailsSection()}
                            </div>
                            <div className="mt-4">
                                <h5 className="border-bottom pb-2">Delivery Details</h5>
                                {renderDeliverySection()}
                            </div>
                        </>
                    ) : (
                        renderExperienceSection()
                    )}
                </Form>
            </Modal.Body>
            <Modal.Footer>
                <Button
                    variant="secondary"
                    className="modal-btn"
                    onClick={activeStep === 0 ? onHide : () => setActiveStep(prev => prev - 1)}
                >
                    {activeStep === 0 ? 'Cancel' : 'Back'}
                </Button>
                <Button
                    variant="primary"
                    className="modal-btn"
                    onClick={handleNext}
                    disabled={isCreating}
                >
                    {isCreating ? 'Creating...' : activeStep === 1 ? 'Create Booking' : 'Next'}
                </Button>
            </Modal.Footer>
        </Modal>
    );
});

export default CreateManualBookingModal;
