'use client';
import React from "react";
import './photo-modal-content.css';
import {Photo} from "@/shared/photo.type";

export function PhotoModalContent({photo}: { photo: Photo }) {
    return (
        <div className="photo-modal">
            <div className="photo-modal__card">
                <div className="photo-modal__grid">
                    <div className="photo-modal__image-container">
                        <img
                            src={photo.urls.full}
                            alt={photo.alt_description || 'Photo'}
                            className="photo-modal__image"
                        />
                        <div className="photo-modal__image-overlay"></div>
                    </div>

                    <div className="photo-modal__content">
                        <h1 className="photo-modal__title">
                            {photo.alt_description}
                        </h1>
                        {photo.user.name && (
                            <p className="photo-modal__subtitle">
                                Author {photo.user.name}
                            </p>
                        )}

                        <p className="photo-modal__subtitle">
                            Created: {new Date(photo.created_at).toLocaleDateString()}
                        </p>

                    </div>
                </div>
            </div>
        </div>
    );
}
