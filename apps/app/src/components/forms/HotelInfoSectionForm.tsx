"use client";

import { Control, useFieldArray } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from "@myapp/ui/components/form";
import { Input } from "@myapp/ui/components/input";
import { Textarea } from "@myapp/ui/components/textarea";
import { Button } from "@myapp/ui/components/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@myapp/ui/components/card";
import { Separator } from "@myapp/ui/components/separator";
import { Building2, Plus, Trash2, ImageIcon } from "lucide-react";
import { type HotelContentFormData, FIELD_HELP_TEXT, getDefaultGalleryItemData } from "@/lib/form-schema";

interface HotelInfoSectionFormProps {
  control: Control<HotelContentFormData>;
}

export function HotelInfoSectionForm({ control }: HotelInfoSectionFormProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "hotelInfo.gallery",
  });

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Building2 className="w-5 h-5 text-primary" />
          <CardTitle>호텔 소개</CardTitle>
        </div>
        <CardDescription>호텔의 기본 정보와 갤러리를 설정하세요</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* 호텔 기본 정보 */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold">기본 정보</h3>

          <FormField
            control={control}
            name="hotelInfo.name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  호텔 이름 <span className="text-red-500">*</span>
                </FormLabel>
                <FormControl>
                  <Input placeholder="그랜드 호텔 서울" {...field} />
                </FormControl>
                <FormDescription>{FIELD_HELP_TEXT.hotelInfo.name}</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name="hotelInfo.description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>호텔 소개</FormLabel>
                <FormControl>
                  <Textarea placeholder="서울 시내 중심가에 위치한 5성급 럭셔리 호텔입니다." rows={5} {...field} />
                </FormControl>
                <FormDescription>{FIELD_HELP_TEXT.hotelInfo.description}</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name="hotelInfo.location"
            render={({ field }) => (
              <FormItem>
                <FormLabel>위치</FormLabel>
                <FormControl>
                  <Input placeholder="서울특별시 중구 명동길 123" {...field} />
                </FormControl>
                <FormDescription>{FIELD_HELP_TEXT.hotelInfo.location}</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={control}
              name="hotelInfo.checkInTime"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>체크인 시간</FormLabel>
                  <FormControl>
                    <Input placeholder="15:00" {...field} />
                  </FormControl>
                  <FormDescription>{FIELD_HELP_TEXT.hotelInfo.checkInTime}</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="hotelInfo.checkOutTime"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>체크아웃 시간</FormLabel>
                  <FormControl>
                    <Input placeholder="11:00" {...field} />
                  </FormControl>
                  <FormDescription>{FIELD_HELP_TEXT.hotelInfo.checkOutTime}</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={control}
              name="hotelInfo.phoneNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>전화번호</FormLabel>
                  <FormControl>
                    <Input placeholder="02-1234-5678" {...field} />
                  </FormControl>
                  <FormDescription>{FIELD_HELP_TEXT.hotelInfo.phoneNumber}</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="hotelInfo.email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>이메일</FormLabel>
                  <FormControl>
                    <Input placeholder="info@hotel.com" {...field} />
                  </FormControl>
                  <FormDescription>{FIELD_HELP_TEXT.hotelInfo.email}</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={control}
            name="hotelInfo.mainImage"
            render={({ field }) => (
              <FormItem>
                <FormLabel>대표 이미지</FormLabel>
                <FormControl>
                  <Input placeholder="https://example.com/hotel-main.jpg" {...field} />
                </FormControl>
                <FormDescription>{FIELD_HELP_TEXT.hotelInfo.mainImage}</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Separator />

        {/* 갤러리 */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">갤러리</h3>
            <Button type="button" variant="outline" size="sm" onClick={() => append(getDefaultGalleryItemData())}>
              <Plus className="w-4 h-4 mr-2" />
              갤러리 추가
            </Button>
          </div>

          {fields.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground border-2 border-dashed rounded-lg">
              <ImageIcon className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>갤러리 항목이 없습니다</p>
              <p className="text-sm">위 버튼을 클릭하여 갤러리를 추가하세요</p>
            </div>
          ) : (
            <div className="space-y-4">
              {fields.map((field, index) => (
                <Card key={field.id} className="border-2">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">갤러리 항목 {index + 1}</CardTitle>
                      <Button type="button" variant="ghost" size="sm" onClick={() => remove(index)}>
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <FormField
                      control={control}
                      name={`hotelInfo.gallery.${index}.image`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>이미지</FormLabel>
                          <FormControl>
                            <Input placeholder="https://example.com/gallery.jpg" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={control}
                      name={`hotelInfo.gallery.${index}.title`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>타이틀</FormLabel>
                          <FormControl>
                            <Input placeholder="로비" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={control}
                      name={`hotelInfo.gallery.${index}.description`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>설명</FormLabel>
                          <FormControl>
                            <Textarea placeholder="넓고 고급스러운 로비 공간" rows={2} {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
