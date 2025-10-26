import React from 'react';
import './photo-card.css';
import {Photo} from "@/shared/photo.type";

interface PhotoCardProps {
    photo: Photo;
    onClick: (photo: Photo) => void;
}

export const PhotoCard: React.FC<PhotoCardProps> = ({ photo, onClick }) => {
    return (
        <div
            className="photo-card"
            onClick={() => onClick(photo)}
        >
            <img
                src={photo.urls.regular}
                alt={photo.alt_description}
                className="photo-card__image"
            />
            <div className="photo-card__overlay"></div>
            <div className="photo-card__content">
                <h3 className="photo-card__title">
                    {photo.alt_description}
                </h3>
            </div>
        </div>
    );
};
