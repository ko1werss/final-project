'use client';

import {useQuery} from "@tanstack/react-query";
import React, {useEffect, useState} from 'react';
import {Search} from 'lucide-react';
import axios from "axios";
import './art-gallery.css';
import {Modal, Pagination, Spin} from "antd";
import {PhotoModalContent} from "@/app/components/photo-modal-content/photo-modal-content";
import {Photo} from "@/shared/photo.type";
import {PhotoCard} from '../photo-card/photo-card';

const ITEMS_PER_PAGE = 20

export const ArtGallery = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPhotos, setTotalPhotos] = useState(0);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');

    const {isPending, error, data: photos} = useQuery<Photo[]>({
        queryKey: ['photos', currentPage, debouncedSearchTerm],
        queryFn: () =>
            axios.get(
                    `https://api.unsplash.com${debouncedSearchTerm ? '/search' : ''}/photos?per_page=${ITEMS_PER_PAGE}&page=${currentPage}&query=${debouncedSearchTerm}`,
                    {
                        headers: {
                            Authorization: 'Client-ID jkq8xwfWDiGfvSsvfth66GYbom4YUJZvO16D_8hhYH8'
                        }
                    }
                ).then((res) => {
                    if (debouncedSearchTerm) {
                        setTotalPhotos(res.data.total)
                        return res.data.results || [];
                    } else {
                        setTotalPhotos(res.headers['x-total'])

                        return res.data;
                    }
                }
            ),
        staleTime: 'static',
        refetchOnWindowFocus: false,
        refetchOnReconnect: false
    })

    const handleModalClose = () => {
        setSelectedPhoto(null);
    }

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearchTerm(searchTerm);
            setCurrentPage(1);
        }, 500);

        return () => {
            clearTimeout(handler);
        };
    }, [searchTerm]);


    if (isPending) {
        return (<Spin spinning/>)
    }

    const modalClassnames = {
        body: 'art-gallery__modal-body',
        mask: 'art-gallery__modal-mask',
        content: 'art-gallery__modal-content',
    }
    return (
        <div className="art-gallery">
            <div className="art-gallery__hero">
                <div className="art-gallery__hero-overlay"></div>
                <div className="art-gallery__hero-content">
                    <h1 className="art-gallery__hero-title">
                        SIMPLY ART. SIMPLY BEAUTIFUL.
                    </h1>
                    <p className="art-gallery__hero-subtitle">
                        For seventeen years, artists and buyers have trusted my web site to buy and sell fine art online
                    </p>

                    <div className="art-gallery__search-bar">
                        <input
                            type="text"
                            placeholder="Enter keywords..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="art-gallery__search-input"
                        />
                        <button className="art-gallery__search-button">
                            <Search color="#1f2937" size={20}/>
                        </button>
                    </div>
                </div>
            </div>

            <div className="art-gallery__categories-section">
                <h2 className="art-gallery__categories-title">
                    Photos
                </h2>

                <div className="art-gallery__grid">
                    {photos?.map((photo) => (
                        <PhotoCard
                            key={photo.id}
                            photo={photo}
                            onClick={(photo) => setSelectedPhoto(photo)}
                        />
                    ))}
                </div>

                {photos?.length === 0 || error && (
                    <div className="art-gallery__no-results">
                        <p>{`No photos found matching "${searchTerm}"`}</p>
                    </div>
                )}
            </div>
            <Pagination
                showSizeChanger={false}
                current={currentPage}
                onChange={(page) => setCurrentPage(page)}
                pageSize={ITEMS_PER_PAGE}
                defaultCurrent={1}
                total={totalPhotos}
            />
            {selectedPhoto &&
                <Modal
                    centered
                    width={{
                        xs: '100vw',
                        sm: '80vw',
                        md: '80vw',
                        lg: '80vw',
                        xl: '80vw',
                        xxl: '80vw',
                    }}
                    classNames={modalClassnames}
                    closable={{'aria-label': 'Custom Close Button'}}
                    onCancel={handleModalClose}
                    open={Boolean(selectedPhoto)}
                    footer={null}>
                        <PhotoModalContent photo={selectedPhoto}/>
                </Modal>
            }
        </div>
    );
};

