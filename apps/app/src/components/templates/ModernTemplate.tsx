"use client";

import { type HotelContentFormData } from "@/lib/form-schema";
import { PLACEHOLDER_IMAGES } from "@/lib/placeholder-images";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import { useState } from "react";
import type { Swiper as SwiperType } from "swiper";
import Image from "next/image";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

interface ModernTemplateProps {
  data: HotelContentFormData;
}

export function ModernTemplate({ data }: ModernTemplateProps) {
  const { banner, hotelInfo, rooms, facilities } = data;
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [facilitiesSwiperInstance, setFacilitiesSwiperInstance] = useState<SwiperType | null>(null);
  const [facilitiesCurrentSlide, setFacilitiesCurrentSlide] = useState(0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 메인 배너 */}
      <section className="relative h-[600px] lg:h-[700px]">
        <div className="box-border flex flex-col gap-[12px] lg:gap-[20px] items-center justify-center px-[20px] lg:px-20 xl:px-32 2xl:px-[320px] py-0 lg:py-[10px] relative size-full">
          {/* 배경 이미지 + 오버레이 */}
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
            <Image
              src={banner.image || PLACEHOLDER_IMAGES.banner}
              alt={banner.title || hotelInfo.name}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
            <div className="absolute bg-[rgba(0,0,0,0.3)] inset-0 z-10" />
          </div>

          {/* 텍스트 컨텐츠 */}
          <div
            className="font-['Marcellus',_serif] leading-[0] not-italic relative shrink-0 text-[32px] lg:text-[60px] text-nowrap text-white"
            data-field="banner.title"
          >
            <p className="leading-[normal] whitespace-pre">{banner.title || hotelInfo.name || "TITLE TEXT"}</p>
          </div>

          {hotelInfo.description && (
            <div
              className="flex flex-col font-['Pretendard',_sans-serif] justify-center leading-[26px] lg:leading-[32px] min-w-full not-italic relative shrink-0 text-[18px] lg:text-[24px] text-center text-white tracking-[-0.2px] max-w-4xl"
              data-field="hotelInfo.description"
              style={{ width: "min-content" }}
            >
              {hotelInfo.description.split("\n").map((line, index) => (
                <p key={index} className={index === 0 ? "mb-0" : ""}>
                  {line}
                </p>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 호텔 정보 섹션 */}
      <section className="bg-white py-[72px] lg:py-[140px]">
        <div className="max-w-[1920px] mx-auto px-[20px] lg:px-20 xl:px-32 2xl:px-[320px]">
          <div className="flex flex-col gap-[28px] lg:gap-[60px] items-start w-full">
            {/* 타이틀 영역 */}
            <div className="flex flex-col gap-[16px] lg:gap-[20px] items-center w-full">
              <div className="flex flex-col gap-[4px] lg:gap-[8px] items-center">
                {/* 별 아이콘 */}
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <div key={star} className="w-[20px] h-[20px] lg:w-[28px] lg:h-[28px]">
                      <Star className="w-full h-full fill-[#d4a574] text-[#d4a574]" />
                    </div>
                  ))}
                </div>

                {/* 호텔명 */}
                <div
                  className="font-['Marcellus',_serif] text-[#161b23] text-[28px] lg:text-[48px] whitespace-nowrap"
                  data-field="hotelInfo.name"
                >
                  {hotelInfo.name || "HOTEL NAME"}
                </div>
              </div>

              {/* 호텔 설명 */}
              {hotelInfo.description && (
                <div
                  className="flex flex-col font-['Pretendard',_sans-serif] justify-center leading-[26px] lg:leading-[28px] min-w-full text-[#444b55] text-[16px] lg:text-[20px] text-center tracking-[-0.2px] max-w-4xl mx-auto"
                  data-field="hotelInfo.description"
                  style={{ width: "min-content" }}
                >
                  {hotelInfo.description.split("\n").map((line, index) => (
                    <p key={index} className={index === 0 ? "mb-0" : ""}>
                      {line}
                    </p>
                  ))}
                </div>
              )}

              {/* 주소 */}
              {hotelInfo.location && (
                <div
                  className="flex flex-col font-['Pretendard',_sans-serif] justify-center text-[#7b818e] text-[14px] lg:text-[16px] text-center tracking-[-0.2px] leading-[20px] lg:leading-[24px]"
                  data-field="hotelInfo.location"
                >
                  {hotelInfo.location}
                </div>
              )}
            </div>

            {/* 큰 이미지 (대표 이미지) */}
            <div className="relative h-[158px] lg:h-[600px] w-full">
              <Image
                src={hotelInfo.mainImage || PLACEHOLDER_IMAGES.hotel}
                alt={hotelInfo.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 1280px"
              />
            </div>

            {/* 갤러리 카드 영역 - Swiper 슬라이더 */}
            {hotelInfo.gallery && hotelInfo.gallery.length > 0 && (
              <div className="w-full">
                <Swiper
                  modules={[Pagination, Navigation]}
                  spaceBetween={12}
                  slidesPerView={1}
                  pagination={{ clickable: true }}
                  navigation
                  breakpoints={{
                    768: {
                      slidesPerView: 2,
                      spaceBetween: 20,
                    },
                    1024: {
                      slidesPerView: 3,
                      spaceBetween: 40,
                    },
                  }}
                  className="feature-cards-swiper"
                >
                  {hotelInfo.gallery.map((item, index) => (
                    <SwiperSlide key={index}>
                      <div
                        className="flex flex-col gap-[16px] lg:gap-[20px] items-start pb-12"
                        data-field={`hotelInfo.gallery.${index}`}
                      >
                        <div className="relative h-[224px] lg:h-[268px] w-full shadow-[0px_3.35px_33.5px_0px_rgba(0,22,55,0.08)] lg:shadow-[0px_4px_40px_0px_rgba(0,22,55,0.08)]">
                          <Image
                            src={item.image || PLACEHOLDER_IMAGES.gallery}
                            alt={item.title || `갤러리 ${index + 1}`}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                        </div>
                        <div className="flex flex-col gap-[6px] lg:gap-[12px] items-start tracking-[-0.2px] w-full px-2">
                          {item.title && (
                            <div className="flex flex-col font-['Pretendard',_sans-serif] justify-center text-[#161b23] text-[20px] lg:text-[24px] w-full font-semibold leading-[28px] lg:leading-[32px]">
                              {item.title}
                            </div>
                          )}
                          {item.description && (
                            <div className="flex flex-col font-['Pretendard',_sans-serif] justify-center text-[#444b55] text-[16px] lg:text-[18px] w-full leading-[24px] lg:leading-[26px]">
                              {item.description.split("\n").map((line, lineIndex) => (
                                <p key={lineIndex} className={lineIndex === 0 ? "mb-0" : ""}>
                                  {line}
                                </p>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 객실 정보 섹션 */}
      <section className="bg-gray-100 py-[72px] lg:py-[140px]">
        <div className="max-w-[1920px] mx-auto px-[20px] lg:px-20 xl:px-32 2xl:px-[320px]">
          {rooms && rooms.length > 0 ? (
            <>
              {/* 모바일/태블릿: Swiper 슬라이더 */}
              <div className="lg:hidden">
                <div className="font-['Marcellus',_serif] text-[#161b23] text-[28px] text-center mb-[28px]">
                  Our Rooms &amp; Suites
                </div>
                <Swiper
                  modules={[Pagination]}
                  spaceBetween={12}
                  slidesPerView={1}
                  pagination={{ clickable: true }}
                  onSwiper={setSwiperInstance}
                  onSlideChange={(swiper) => setCurrentSlide(swiper.activeIndex)}
                  className="rooms-swiper-mobile"
                >
                  {rooms.map((room, index) => (
                    <SwiperSlide key={room.id || index}>
                      <div className="flex flex-col items-start">
                        <div className="relative h-[224px] w-full overflow-hidden">
                          {room.image ? (
                            <Image src={room.image} alt={room.title} fill className="object-cover" sizes="100vw" />
                          ) : (
                            <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
                              <span className="text-gray-400 text-sm">No Image</span>
                            </div>
                          )}
                        </div>
                        <div className="bg-white w-full p-[20px] flex flex-col gap-[4px]">
                          <div className="font-['Marcellus',_serif] text-[#5b626b] text-[16px] tracking-[0.2px]">
                            {room.bedType || "Junior Suite with Terrace"}
                          </div>
                          <div
                            className="font-['Pretendard',_sans-serif] text-[#161b23] text-[20px] font-semibold tracking-[-0.2px] leading-[28px]"
                            data-field={`rooms.${index}.name`}
                          >
                            {room.title}
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

              {/* 데스크탑: 커스텀 3칼럼 레이아웃 */}
              <div className="hidden lg:flex gap-[40px] items-center">
                {/* 왼쪽 칼럼: 타이틀 + 첫 번째 카드 */}
                <div className="flex flex-col gap-[48px] items-start shrink-0">
                  <div className="flex flex-col font-['Marcellus',_serif] text-[#161b23] text-[48px] leading-[normal] whitespace-pre">
                    <p className="mb-0">Our Rooms &amp;</p>
                    <p>Suites</p>
                  </div>
                  {rooms[currentSlide] && (
                    <div className="flex flex-col items-start">
                      <div className="relative h-[268px] w-[400px] overflow-hidden">
                        {rooms[currentSlide].image ? (
                          <Image
                            src={rooms[currentSlide].image}
                            alt={rooms[currentSlide].title || "객실"}
                            fill
                            className="object-cover"
                            sizes="400px"
                          />
                        ) : (
                          <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
                            <span className="text-gray-400 text-sm">No Image</span>
                          </div>
                        )}
                      </div>
                      <div className="bg-white w-full p-[24px] flex flex-col gap-[8px]">
                        <div className="font-['Marcellus',_serif] text-[#5b626b] text-[20px] tracking-[0.2px] whitespace-nowrap">
                          {rooms[currentSlide].bedType || "Room"}
                        </div>
                        <div
                          className="font-['Pretendard',_sans-serif] text-[#161b23] text-[24px] font-semibold tracking-[-0.2px] leading-[32px] whitespace-nowrap"
                          data-field={`rooms.${currentSlide}.title`}
                        >
                          {rooms[currentSlide].title}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* 중앙 칼럼: 두 번째 카드 (중앙 정렬) */}
                <div className="flex flex-row items-center self-stretch">
                  <div className="flex flex-col gap-[28px] h-full items-start justify-center shrink-0">
                    {rooms[currentSlide + 1] && (
                      <div className="flex flex-col items-start">
                        <div className="relative h-[268px] w-[400px] overflow-hidden">
                          {rooms[currentSlide + 1].image ? (
                            <Image
                              src={rooms[currentSlide + 1].image}
                              alt={rooms[currentSlide + 1].title || "객실"}
                              fill
                              className="object-cover"
                              sizes="400px"
                            />
                          ) : (
                            <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
                              <span className="text-gray-400 text-sm">No Image</span>
                            </div>
                          )}
                        </div>
                        <div className="bg-white w-full p-[24px] flex flex-col gap-[8px]">
                          <div className="font-['Marcellus',_serif] text-[#5b626b] text-[20px] tracking-[0.2px] whitespace-nowrap">
                            {rooms[currentSlide + 1].bedType || "Room"}
                          </div>
                          <div
                            className="font-['Pretendard',_sans-serif] text-[#161b23] text-[24px] font-semibold tracking-[-0.2px] leading-[32px] whitespace-nowrap"
                            data-field={`rooms.${currentSlide + 1}.title`}
                          >
                            {rooms[currentSlide + 1].title}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* 오른쪽 칼럼: 세 번째 카드 + 네비게이션 */}
                <div className="flex flex-row items-center self-stretch">
                  <div className="flex flex-col gap-[28px] h-full items-end shrink-0">
                    {/* 세 번째 카드 (상단) */}
                    <div className="flex-1 flex flex-col gap-[28px] items-start">
                      {rooms[currentSlide + 2] && (
                        <div className="flex flex-col items-start">
                          <div className="relative h-[268px] w-[400px] overflow-hidden">
                            {rooms[currentSlide + 2].image ? (
                              <Image
                                src={rooms[currentSlide + 2].image}
                                alt={rooms[currentSlide + 2].title || "객실"}
                                fill
                                className="object-cover"
                                sizes="400px"
                              />
                            ) : (
                              <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
                                <span className="text-gray-400 text-sm">No Image</span>
                              </div>
                            )}
                          </div>
                          <div className="bg-white w-full p-[24px] flex flex-col gap-[8px]">
                            <div className="font-['Marcellus',_serif] text-[#5b626b] text-[20px] tracking-[0.2px] whitespace-nowrap">
                              {rooms[currentSlide + 2].bedType || "Room"}
                            </div>
                            <div
                              className="font-['Pretendard',_sans-serif] text-[#161b23] text-[24px] font-semibold tracking-[-0.2px] leading-[32px] whitespace-nowrap"
                              data-field={`rooms.${currentSlide + 2}.title`}
                            >
                              {rooms[currentSlide + 2].title}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* 네비게이션 (하단) */}
                    <div className="flex gap-[28px] items-center">
                      <button
                        onClick={() => swiperInstance?.slidePrev()}
                        disabled={currentSlide === 0}
                        className="flex items-center justify-center w-[32px] h-[32px] disabled:opacity-30 transition-opacity"
                        aria-label="이전"
                      >
                        <ChevronLeft className="w-[28px] h-[28px] text-[#161b23]" />
                      </button>

                      <div className="flex font-['Marcellus',_serif] items-center text-[18px] leading-[normal]">
                        <span className="text-[#161b23]">{currentSlide + 1}</span>
                        <span className="text-[#7b818e]">/{rooms.length}</span>
                      </div>

                      <button
                        onClick={() => swiperInstance?.slideNext()}
                        disabled={currentSlide >= rooms.length - 3}
                        className="flex items-center justify-center w-[32px] h-[32px] disabled:opacity-30 transition-opacity"
                        aria-label="다음"
                      >
                        <ChevronRight className="w-[28px] h-[28px] text-[#161b23]" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* 데스크탑 전용: 숨겨진 Swiper (상태 관리용) */}
              <div className="hidden">
                <Swiper
                  modules={[]}
                  slidesPerView={1}
                  onSwiper={setSwiperInstance}
                  onSlideChange={(swiper) => setCurrentSlide(swiper.activeIndex)}
                >
                  {rooms.map((room, index) => (
                    <SwiperSlide key={room.id || index}>
                      <div />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">등록된 객실이 없습니다.</p>
            </div>
          )}
        </div>
      </section>

      {/* 시설 및 서비스 섹션 */}
      <section className="bg-white py-[72px] lg:py-[140px]">
        <div className="max-w-[1920px] mx-auto px-[20px] lg:px-20 xl:px-32 2xl:px-[320px]">
          {/* 섹션 타이틀 */}
          <div className="text-center mb-[40px] lg:mb-[80px]">
            <div className="font-['Marcellus',_serif] text-[#161b23] text-[28px] lg:text-[48px] mb-[12px] lg:mb-[16px]">
              Facilities &amp; Services
            </div>
            <p className="font-['Pretendard',_sans-serif] text-[#7b818e] text-[14px] lg:text-[16px] tracking-[-0.2px] leading-[20px] lg:leading-[24px]">
              호텔에서 제공하는 다양한 편의시설과 서비스를 경험해보세요
            </p>
          </div>

          {/* 시설 Carousel */}
          <div className="w-full">
            {(() => {
              // 기본 플레이스홀더 시설
              const defaultFacilities = [
                {
                  name: "레스토랑",
                  image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
                  description: "세계 각국의 요리를 선보이는 고급 레스토랑",
                },
                {
                  name: "루프탑 바",
                  image: "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=800&q=80",
                  description: "도심의 야경을 감상하며 즐기는 프리미엄 바",
                },
                {
                  name: "피트니스센터",
                  image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
                  description: "최신 운동 기구가 완비된 24시간 피트니스센터",
                },
                {
                  name: "스파 & 사우나",
                  image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80",
                  description: "전문 테라피스트의 케어로 피로를 풀어보세요",
                },
              ];

              const facilitiesToShow = facilities && facilities.length > 0 ? facilities : defaultFacilities;

              return (
                <>
                  <Swiper
                    modules={[]}
                    spaceBetween={20}
                    slidesPerView={1}
                    onSwiper={setFacilitiesSwiperInstance}
                    onSlideChange={(swiper) => setFacilitiesCurrentSlide(swiper.activeIndex)}
                    breakpoints={{
                      768: {
                        slidesPerView: 2,
                        spaceBetween: 20,
                      },
                      1024: {
                        slidesPerView: 2,
                        spaceBetween: 40,
                      },
                    }}
                    className="facilities-swiper"
                  >
                    {facilitiesToShow.map((facility, index) => (
                      <SwiperSlide key={index}>
                        <div
                          className="relative h-[224px] lg:h-[400px] w-full overflow-hidden shadow-[0px_3.35px_33.5px_0px_rgba(0,22,55,0.08)] lg:shadow-[0px_4px_40px_0px_rgba(0,22,55,0.08)]"
                          data-field={`facilities.${index}`}
                        >
                          {/* 시설 이미지 */}
                          <Image
                            src={facility.image || PLACEHOLDER_IMAGES.facility}
                            alt={facility.name || "시설"}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 50vw"
                          />

                          {/* 어두운 그라디언트 오버레이 */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                          {/* 시설 정보 - 이미지 위 하단 좌측 */}
                          <div className="absolute bottom-0 left-0 right-0 p-[20px] lg:p-[32px] z-10">
                            <div className="flex flex-col gap-[8px] lg:gap-[12px]">
                              <div
                                className="font-['Pretendard',_sans-serif] text-white text-[20px] lg:text-[28px] font-semibold leading-[28px] lg:leading-[36px] tracking-[-0.2px]"
                                data-field={`facilities.${index}.name`}
                              >
                                {facility.name}
                              </div>
                              {facility.description && (
                                <div
                                  className="font-['Pretendard',_sans-serif] text-white/90 text-[14px] lg:text-[16px] leading-[22px] lg:leading-[24px] tracking-[-0.2px]"
                                  data-field={`facilities.${index}.description`}
                                >
                                  {facility.description}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>

                  {/* 커스텀 네비게이션 */}
                  <div className="flex justify-center items-center gap-[20px] lg:gap-[28px] mt-[28px] lg:mt-[40px]">
                    <button
                      onClick={() => facilitiesSwiperInstance?.slidePrev()}
                      disabled={facilitiesCurrentSlide === 0}
                      className="flex items-center justify-center w-[32px] h-[32px] disabled:opacity-30 transition-opacity"
                      aria-label="이전"
                    >
                      <ChevronLeft className="w-[24px] h-[24px] lg:w-[28px] lg:h-[28px] text-[#161b23]" />
                    </button>

                    <div className="flex font-['Marcellus',_serif] items-center text-[16px] lg:text-[18px] leading-[normal]">
                      <span className="text-[#161b23]">{facilitiesCurrentSlide + 1}</span>
                      <span className="text-[#7b818e] mx-1">/</span>
                      <span className="text-[#7b818e]">{facilitiesToShow.length}</span>
                    </div>

                    <button
                      onClick={() => facilitiesSwiperInstance?.slideNext()}
                      disabled={facilitiesCurrentSlide >= facilitiesToShow.length - 1}
                      className="flex items-center justify-center w-[32px] h-[32px] disabled:opacity-30 transition-opacity"
                      aria-label="다음"
                    >
                      <ChevronRight className="w-[24px] h-[24px] lg:w-[28px] lg:h-[28px] text-[#161b23]" />
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      </section>

      {/* 푸터 */}
      <footer className="bg-[#161b23] py-[60px] lg:py-[100px]">
        <div className="max-w-[1920px] mx-auto px-[20px] lg:px-20 xl:px-32 2xl:px-[320px]">
          <div className="flex flex-col gap-[40px] lg:gap-[60px] items-center">
            {/* 호텔 로고 */}
            <div
              className="font-['Marcellus',_serif] text-white text-[24px] lg:text-[36px] text-center"
              data-field="hotelInfo.name"
            >
              {hotelInfo.name || "HOTEL LOGO"}
            </div>

            {/* 연락처 정보 */}
            <div className="flex flex-col gap-[16px] lg:gap-[20px] items-center w-full">
              {/* 주소 */}
              {hotelInfo.location && (
                <div
                  className="font-['Pretendard',_sans-serif] text-white/80 text-[14px] lg:text-[16px] text-center tracking-[-0.2px] leading-[20px] lg:leading-[24px]"
                  data-field="hotelInfo.location"
                >
                  {hotelInfo.location}
                </div>
              )}

              {/* 전화번호 & 이메일 */}
              <div className="flex flex-col lg:flex-row gap-[8px] lg:gap-[20px] items-center">
                {hotelInfo.phoneNumber && (
                  <div
                    className="font-['Pretendard',_sans-serif] text-white/80 text-[14px] lg:text-[16px] tracking-[-0.2px] leading-[20px] lg:leading-[24px]"
                    data-field="hotelInfo.phoneNumber"
                  >
                    Tel. {hotelInfo.phoneNumber}
                  </div>
                )}
                {hotelInfo.phoneNumber && hotelInfo.email && <div className="hidden lg:block text-white/40">|</div>}
                {hotelInfo.email && (
                  <div
                    className="font-['Pretendard',_sans-serif] text-white/80 text-[14px] lg:text-[16px] tracking-[-0.2px] leading-[20px] lg:leading-[24px]"
                    data-field="hotelInfo.email"
                  >
                    {hotelInfo.email}
                  </div>
                )}
              </div>

              {/* 체크인/체크아웃 시간 */}
              {(hotelInfo.checkInTime || hotelInfo.checkOutTime) && (
                <div className="flex flex-col lg:flex-row gap-[8px] lg:gap-[20px] items-center">
                  {hotelInfo.checkInTime && (
                    <div
                      className="font-['Pretendard',_sans-serif] text-white/60 text-[13px] lg:text-[14px] tracking-[-0.2px] leading-[18px] lg:leading-[20px]"
                      data-field="hotelInfo.checkInTime"
                    >
                      Check-in: {hotelInfo.checkInTime}
                    </div>
                  )}
                  {hotelInfo.checkInTime && hotelInfo.checkOutTime && (
                    <div className="hidden lg:block text-white/40">|</div>
                  )}
                  {hotelInfo.checkOutTime && (
                    <div
                      className="font-['Pretendard',_sans-serif] text-white/60 text-[13px] lg:text-[14px] tracking-[-0.2px] leading-[18px] lg:leading-[20px]"
                      data-field="hotelInfo.checkOutTime"
                    >
                      Check-out: {hotelInfo.checkOutTime}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 구분선 */}
            <div className="w-full h-[1px] bg-white/20" />

            {/* 저작권 */}
            <div className="font-['Pretendard',_sans-serif] text-white/40 text-[12px] lg:text-[14px] text-center tracking-[-0.2px] leading-[18px] lg:leading-[20px]">
              © 2024 {hotelInfo.name || "Hotel"}. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
