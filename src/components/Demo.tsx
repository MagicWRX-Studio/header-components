'use client';

import React from 'react';
import { BrandHeaderContainer } from '../components/BrandHeaderContainer';
import { BrandNavbar } from '../components/BrandNavbar';
import { HeaderSlidingImages } from '../components/HeaderSlidingImages';

export default function HeaderComponentsDemo() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold mb-4">Header Components</h2>
        <p className="text-sm text-gray-600 mb-6">
          A collection of reusable header components including brand containers, navigation bars, and sliding image headers.
        </p>
      </div>

      <div className="space-y-8">
        <section>
          <h3 className="text-lg font-medium mb-4">Brand Header Container</h3>
          <BrandHeaderContainer
            settings={{
              height: '200',
              bgColor: '#f3f4f6',
              bgImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=400&fit=crop'
            }}
          >
            <div className="flex items-center justify-center h-full text-white text-2xl font-bold">
              Sample Content
            </div>
          </BrandHeaderContainer>
        </section>

        <section>
          <h3 className="text-lg font-medium mb-4">Brand Navbar</h3>
          <BrandNavbar
            settings={{
              logoImage: 'https://via.placeholder.com/40x40?text=Logo',
              bgColor: '#ffffff'
            }}
            links={[
              { title: 'Home', url: '#' },
              { title: 'About', url: '#' },
              { title: 'Services', url: '#' },
              { title: 'Contact', url: '#' }
            ]}
          />
        </section>

        <section>
          <h3 className="text-lg font-medium mb-4">Header Sliding Images</h3>
          <HeaderSlidingImages
            promoLinks={[
              {
                id: '1',
                title: 'Explore Nature',
                url: '#',
                imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=400&fit=crop',
                position: 'center',
                altText: 'Mountain landscape'
              },
              {
                id: '2',
                title: 'Relax by the Sea',
                url: '#',
                imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&h=400&fit=crop',
                position: 'center',
                altText: 'Ocean waves'
              }
            ]}
          />
        </section>
      </div>
    </div>
  );
}