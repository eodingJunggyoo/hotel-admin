"use client";

import { type HotelContentFormData } from "@/lib/form-schema";
import { Phone, Mail, MapPin, Clock, Star, Wifi, Car, Coffee, Utensils } from "lucide-react";

interface SignatureTemplateProps {
  data: HotelContentFormData;
}

export function SignatureTemplate({ data }: SignatureTemplateProps) {
  const { main, rooms } = data;

  // 어메니티 아이콘 매핑
  const getAmenityIcon = (amenity: string) => {
    const lowerAmenity = amenity.toLowerCase();
    if (lowerAmenity.includes("wifi") || lowerAmenity.includes("와이파이")) return <Wifi className="w-4 h-4" />;
    if (lowerAmenity.includes("주차") || lowerAmenity.includes("parking")) return <Car className="w-4 h-4" />;
    if (lowerAmenity.includes("커피") || lowerAmenity.includes("coffee")) return <Coffee className="w-4 h-4" />;
    if (lowerAmenity.includes("레스토랑") || lowerAmenity.includes("restaurant"))
      return <Utensils className="w-4 h-4" />;
    return <Star className="w-4 h-4" />;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* 헤더 */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900" data-field="main.title">
                {main.title}
              </h1>
              {main.location && (
                <p className="text-sm text-gray-600 flex items-center mt-1" data-field="main.location">
                  <MapPin className="w-4 h-4 mr-1" />
                  {main.location}
                </p>
              )}
            </div>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              {main.phoneNumber && (
                <a
                  href={`tel:${main.phoneNumber}`}
                  className="flex items-center hover:text-blue-600"
                  data-field="main.phoneNumber"
                >
                  <Phone className="w-4 h-4 mr-1" />
                  {main.phoneNumber}
                </a>
              )}
              {main.email && (
                <a
                  href={`mailto:${main.email}`}
                  className="flex items-center hover:text-blue-600"
                  data-field="main.email"
                >
                  <Mail className="w-4 h-4 mr-1" />
                  {main.email}
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* 메인 배너 */}
      <section className="relative">
        {main.bannerImages && main.bannerImages.length > 0 && (
          <div className="relative h-96 overflow-hidden">
            <img
              src={main.bannerImages[0]}
              alt={main.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src =
                  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDgwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI4MDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0zOTUgMTk1SDQwNVYyMDVIMzk1VjE5NVoiIGZpbGw9IiM5Q0EzQUYiLz4KPC9zdmc+";
              }}
            />
            <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
              <div className="text-center text-white">
                <h2 className="text-4xl font-bold mb-4" data-field="main.title">
                  {main.title}
                </h2>
                {main.highlights && main.highlights.length > 0 && (
                  <div className="flex flex-wrap justify-center gap-2" data-field="main.highlights">
                    {main.highlights.map((highlight, index) => (
                      <span
                        key={index}
                        className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm backdrop-blur-sm"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 호텔 정보 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* 호텔 설명 */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">호텔 소개</h3>
              {main.description ? (
                <p className="text-gray-600 leading-relaxed" data-field="main.description">
                  {main.description}
                </p>
              ) : (
                <p className="text-gray-400 italic">호텔 설명이 없습니다.</p>
              )}
            </div>

            {/* 체크인/체크아웃 정보 */}
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">이용 안내</h3>
              <div className="space-y-4">
                {main.checkInTime && (
                  <div className="flex items-center">
                    <Clock className="w-5 h-5 text-blue-600 mr-3" />
                    <div>
                      <span className="font-medium">체크인:</span>
                      <span className="ml-2 text-gray-600">{main.checkInTime}</span>
                    </div>
                  </div>
                )}
                {main.checkOutTime && (
                  <div className="flex items-center">
                    <Clock className="w-5 h-5 text-blue-600 mr-3" />
                    <div>
                      <span className="font-medium">체크아웃:</span>
                      <span className="ml-2 text-gray-600">{main.checkOutTime}</span>
                    </div>
                  </div>
                )}
                {main.location && (
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 text-blue-600 mr-3" />
                    <div>
                      <span className="font-medium">위치:</span>
                      <span className="ml-2 text-gray-600">{main.location}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 객실 정보 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">객실 안내</h3>

          {rooms && rooms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {rooms.map((room, index) => (
                <div key={room.roomId || index} className="bg-white rounded-lg shadow-lg overflow-hidden">
                  {/* 객실 이미지 */}
                  {room.images && room.images.length > 0 && (
                    <div className="h-48 overflow-hidden">
                      <img
                        src={room.images[0]}
                        alt={room.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src =
                            "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xOTUgMTQ1SDIwNVYxNTVIMTk1VjE0NVoiIGZpbGw9IiM5Q0EzQUYiLz4KPC9zdmc+";
                        }}
                      />
                    </div>
                  )}

                  <div className="p-6">
                    {/* 객실명 */}
                    <h4 className="text-xl font-bold text-gray-900 mb-2" data-field={`rooms.${index}.name`}>
                      {room.name}
                    </h4>

                    {/* 객실 정보 */}
                    <div className="space-y-2 mb-4">
                      {room.capacity && (
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">수용인원:</span> {room.capacity}명
                        </p>
                      )}
                      {room.bedType && (
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">침대:</span> {room.bedType}
                        </p>
                      )}
                      {room.roomSize && (
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">크기:</span> {room.roomSize}㎡
                        </p>
                      )}
                    </div>

                    {/* 어메니티 */}
                    {room.amenities && room.amenities.length > 0 && (
                      <div className="mb-4">
                        <p className="text-sm font-medium text-gray-900 mb-2">편의시설</p>
                        <div className="flex flex-wrap gap-2">
                          {room.amenities.map((amenity, amenityIndex) => (
                            <span
                              key={amenityIndex}
                              className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                            >
                              {getAmenityIcon(amenity)}
                              <span className="ml-1">{amenity}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 객실 설명 */}
                    {room.description && <p className="text-sm text-gray-600 mb-4">{room.description}</p>}

                    {/* 가격 */}
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-blue-600" data-field={`rooms.${index}.price`}>
                        ₩{room.price.toLocaleString()}
                      </span>
                      <span className="text-sm text-gray-500">/ 박</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">등록된 객실이 없습니다.</p>
            </div>
          )}
        </div>
      </section>

      {/* 푸터 */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h4 className="text-xl font-bold mb-4">{main.title}</h4>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm">
              {main.location && (
                <span className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  {main.location}
                </span>
              )}
              {main.phoneNumber && (
                <span className="flex items-center">
                  <Phone className="w-4 h-4 mr-1" />
                  {main.phoneNumber}
                </span>
              )}
              {main.email && (
                <span className="flex items-center">
                  <Mail className="w-4 h-4 mr-1" />
                  {main.email}
                </span>
              )}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-700 text-xs text-gray-400">
              © 2024 {main.title}. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
