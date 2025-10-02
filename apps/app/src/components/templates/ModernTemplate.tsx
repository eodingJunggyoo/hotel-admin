"use client";

import { type HotelContentFormData } from "@/lib/form-schema";
import { Phone, Mail, MapPin, Clock, Star, Wifi, Car, Coffee, Utensils, ChevronRight } from "lucide-react";

interface ModernTemplateProps {
  data: HotelContentFormData;
}

export function ModernTemplate({ data }: ModernTemplateProps) {
  const { main, rooms } = data;

  // 어메니티 아이콘 매핑
  const getAmenityIcon = (amenity: string) => {
    const lowerAmenity = amenity.toLowerCase();
    if (lowerAmenity.includes("wifi") || lowerAmenity.includes("와이파이")) return <Wifi className="w-5 h-5" />;
    if (lowerAmenity.includes("주차") || lowerAmenity.includes("parking")) return <Car className="w-5 h-5" />;
    if (lowerAmenity.includes("커피") || lowerAmenity.includes("coffee")) return <Coffee className="w-5 h-5" />;
    if (lowerAmenity.includes("레스토랑") || lowerAmenity.includes("restaurant"))
      return <Utensils className="w-5 h-5" />;
    return <Star className="w-5 h-5" />;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 모던 헤더 */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-light text-gray-900 tracking-wide" data-field="main.title">
                {main.title}
              </h1>
              {main.location && (
                <p className="text-gray-500 mt-1 font-light" data-field="main.location">
                  {main.location}
                </p>
              )}
            </div>
            <div className="hidden md:flex items-center space-x-8">
              {main.phoneNumber && (
                <a
                  href={`tel:${main.phoneNumber}`}
                  className="text-gray-600 hover:text-black transition-colors font-light"
                  data-field="main.phoneNumber"
                >
                  {main.phoneNumber}
                </a>
              )}
              <button className="bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition-colors font-light">
                예약하기
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 풀스크린 히어로 섹션 */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {main.bannerImages && main.bannerImages.length > 0 && (
          <div className="absolute inset-0">
            <img
              src={main.bannerImages[0]}
              alt={main.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src =
                  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTkyMCIgaGVpZ2h0PSIxMDgwIiB2aWV3Qm94PSIwIDAgMTkyMCAxMDgwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cmVjdCB3aWR0aD0iMTkyMCIgaGVpZ2h0PSIxMDgwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik05NTUgNTM1SDk2NVY1NDVIOTU1VjUzNVoiIGZpbGw9IiM5Q0EzQUYiLz4KPC9zdmc+";
              }}
            />
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
          </div>
        )}

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
          <h2 className="text-6xl md:text-7xl font-thin mb-8 tracking-wider" data-field="main.title">
            {main.title}
          </h2>
          {main.highlights && main.highlights.length > 0 && (
            <div className="flex flex-wrap justify-center gap-4 mb-12" data-field="main.highlights">
              {main.highlights.map((highlight, index) => (
                <span
                  key={index}
                  className="border border-white border-opacity-50 px-6 py-2 text-sm font-light tracking-wide backdrop-blur-sm"
                >
                  {highlight}
                </span>
              ))}
            </div>
          )}
          <button className="bg-white text-black px-8 py-3 font-light tracking-wide hover:bg-gray-100 transition-colors">
            객실 둘러보기
          </button>
        </div>
      </section>

      {/* 미니멀 소개 섹션 */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-4xl font-thin text-gray-900 mb-12 tracking-wide">Experience</h3>
          {main.description ? (
            <p
              className="text-lg text-gray-600 leading-relaxed font-light max-w-2xl mx-auto"
              data-field="main.description"
            >
              {main.description}
            </p>
          ) : (
            <p className="text-lg text-gray-400 italic font-light">호텔의 특별한 경험을 준비하고 있습니다.</p>
          )}
        </div>
      </section>

      {/* 정보 그리드 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {main.checkInTime && (
              <div className="text-center">
                <Clock className="w-8 h-8 text-gray-400 mx-auto mb-4" />
                <h4 className="text-lg font-light text-gray-900 mb-2">체크인</h4>
                <p className="text-gray-600 font-light" data-field="main.checkInTime">
                  {main.checkInTime}
                </p>
              </div>
            )}
            {main.checkOutTime && (
              <div className="text-center">
                <Clock className="w-8 h-8 text-gray-400 mx-auto mb-4" />
                <h4 className="text-lg font-light text-gray-900 mb-2">체크아웃</h4>
                <p className="text-gray-600 font-light" data-field="main.checkOutTime">
                  {main.checkOutTime}
                </p>
              </div>
            )}
            {main.location && (
              <div className="text-center">
                <MapPin className="w-8 h-8 text-gray-400 mx-auto mb-4" />
                <h4 className="text-lg font-light text-gray-900 mb-2">위치</h4>
                <p className="text-gray-600 font-light" data-field="main.location">
                  {main.location}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 모던 객실 섹션 */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-thin text-gray-900 tracking-wide">Rooms</h3>
            <div className="w-16 h-px bg-gray-300 mx-auto mt-8"></div>
          </div>

          {rooms && rooms.length > 0 ? (
            <div className="space-y-16">
              {rooms.map((room, index) => (
                <div
                  key={room.roomId || index}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? "lg:grid-flow-col-dense" : ""
                  }`}
                >
                  {/* 객실 이미지 */}
                  <div className={`${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                    {room.images && room.images.length > 0 && (
                      <div className="aspect-[4/3] overflow-hidden">
                        <img
                          src={room.images[0]}
                          alt={room.name}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src =
                              "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQ1MCIgdmlld0JveD0iMCAwIDYwMCA0NTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI2MDAiIGhlaWdodD0iNDUwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0yOTUgMjIwSDMwNVYyMzBIMjk1VjIyMFoiIGZpbGw9IiM5Q0EzQUYiLz4KPC9zdmc+";
                          }}
                        />
                      </div>
                    )}
                  </div>

                  {/* 객실 정보 */}
                  <div className={`${index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}`}>
                    <h4
                      className="text-3xl font-thin text-gray-900 mb-6 tracking-wide"
                      data-field={`rooms.${index}.name`}
                    >
                      {room.name}
                    </h4>

                    {/* 객실 세부정보 */}
                    <div className="space-y-3 mb-8 text-gray-600 font-light">
                      {room.capacity && <p data-field={`rooms.${index}.capacity`}>수용인원: {room.capacity}명</p>}
                      {room.bedType && <p data-field={`rooms.${index}.bedType`}>침대 타입: {room.bedType}</p>}
                      {room.roomSize && <p data-field={`rooms.${index}.roomSize`}>객실 크기: {room.roomSize}㎡</p>}
                    </div>

                    {/* 어메니티 */}
                    {room.amenities && room.amenities.length > 0 && (
                      <div className="mb-8" data-field={`rooms.${index}.amenities`}>
                        <div className="grid grid-cols-2 gap-4">
                          {room.amenities.map((amenity, amenityIndex) => (
                            <div key={amenityIndex} className="flex items-center text-gray-600 font-light">
                              {getAmenityIcon(amenity)}
                              <span className="ml-3">{amenity}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 객실 설명 */}
                    {room.description && (
                      <p
                        className="text-gray-600 leading-relaxed font-light mb-8"
                        data-field={`rooms.${index}.description`}
                      >
                        {room.description}
                      </p>
                    )}

                    {/* 가격 및 예약 */}
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-3xl font-light text-gray-900" data-field={`rooms.${index}.price`}>
                          ₩{room.price.toLocaleString()}
                        </span>
                        <span className="text-gray-500 font-light ml-2">/ 박</span>
                      </div>
                      <button className="flex items-center text-gray-900 hover:text-gray-600 transition-colors font-light">
                        예약하기
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-400 font-light">준비 중인 객실이 있습니다.</p>
            </div>
          )}
        </div>
      </section>

      {/* 미니멀 푸터 */}
      <footer className="bg-black text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center">
            <h4 className="text-2xl font-thin mb-8 tracking-wider">{main.title}</h4>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-12 text-sm font-light">
              {main.location && <span data-field="main.location">{main.location}</span>}
              {main.phoneNumber && <span data-field="main.phoneNumber">{main.phoneNumber}</span>}
              {main.email && <span data-field="main.email">{main.email}</span>}
            </div>
            <div className="mt-12 pt-8 border-t border-gray-800 text-xs text-gray-400 font-light">
              © 2024 {main.title}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
