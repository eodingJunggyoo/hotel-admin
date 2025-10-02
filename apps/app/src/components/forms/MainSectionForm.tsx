"use client";

import { useFieldArray, useFormContext, Control } from "react-hook-form";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@myapp/ui/components/form";
import { Input } from "@myapp/ui/components/input";
import { Textarea } from "@myapp/ui/components/textarea";
import { Button } from "@myapp/ui/components/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@myapp/ui/components/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@myapp/ui/components/tooltip";
import { Plus, Trash2, HelpCircle, Hotel } from "lucide-react";
import { FIELD_HELP_TEXT, type HotelContentFormData } from "@/lib/form-schema";

interface MainSectionFormProps {
  control?: Control<HotelContentFormData>;
}

export function MainSectionForm({ control: controlProp }: MainSectionFormProps) {
  // props로 받은 control이 있으면 사용하고, 없으면 useFormContext 사용
  const formContext = useFormContext<HotelContentFormData>();
  const control = controlProp || formContext?.control;

  // control이 없으면 에러 처리
  if (!control) {
    console.error("MainSectionForm: No form control available. Make sure the component is wrapped in a Form provider.");
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center text-muted-foreground">
            폼 컨텍스트를 찾을 수 없습니다. 페이지를 새로고침해주세요.
          </div>
        </CardContent>
      </Card>
    );
  }

  const {
    fields: bannerImageFields,
    append: appendBannerImage,
    remove: removeBannerImage,
  } = useFieldArray({
    control,
    name: "main.bannerImages",
  });

  const {
    fields: highlightFields,
    append: appendHighlight,
    remove: removeHighlight,
  } = useFieldArray({
    control,
    name: "main.highlights",
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Hotel className="w-5 h-5 text-primary" />
          호텔 기본 정보
        </CardTitle>
        <CardDescription>호텔의 기본적인 정보를 입력하세요.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <TooltipProvider>
          {/* 호텔명 */}
          <FormField
            control={control}
            name="main.title"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-center gap-2">
                  호텔명 <span className="text-destructive">*</span>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{FIELD_HELP_TEXT.main.title}</p>
                    </TooltipContent>
                  </Tooltip>
                </FormLabel>
                <FormControl>
                  <Input placeholder="그랜드 호텔 서울" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* 배너 이미지 */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <FormLabel className="flex items-center gap-2">
                배너 이미지 <span className="text-destructive">*</span>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{FIELD_HELP_TEXT.main.bannerImages}</p>
                  </TooltipContent>
                </Tooltip>
              </FormLabel>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => appendBannerImage("")}
                className="ml-auto"
              >
                <Plus className="w-4 h-4 mr-1" />
                추가
              </Button>
            </div>
            <div className="space-y-3">
              {bannerImageFields.map((field, index) => (
                <FormField
                  key={field.id}
                  control={control}
                  name={`main.bannerImages.${index}`}
                  render={({ field: inputField }) => (
                    <FormItem>
                      <div className="flex gap-2">
                        <FormControl>
                          <Input
                            placeholder="https://example.com/banner-image.jpg"
                            {...inputField}
                            className="flex-1"
                          />
                        </FormControl>
                        {bannerImageFields.length > 1 && (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => removeBannerImage(index)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}
            </div>
          </div>

          {/* 하이라이트 */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <FormLabel className="flex items-center gap-2">
                하이라이트
                <Tooltip>
                  <TooltipTrigger asChild>
                    <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{FIELD_HELP_TEXT.main.highlights}</p>
                  </TooltipContent>
                </Tooltip>
              </FormLabel>
              <Button type="button" variant="outline" size="sm" onClick={() => appendHighlight("")} className="ml-auto">
                <Plus className="w-4 h-4 mr-1" />
                추가
              </Button>
            </div>
            <div className="space-y-3">
              {highlightFields.map((field, index) => (
                <FormField
                  key={field.id}
                  control={control}
                  name={`main.highlights.${index}`}
                  render={({ field: inputField }) => (
                    <FormItem>
                      <div className="flex gap-2">
                        <FormControl>
                          <Input placeholder="시내 중심가 위치" {...inputField} className="flex-1" />
                        </FormControl>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeHighlight(index)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}
            </div>
          </div>

          {/* 설명 */}
          <FormField
            control={control}
            name="main.description"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-center gap-2">
                  호텔 설명
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{FIELD_HELP_TEXT.main.description}</p>
                    </TooltipContent>
                  </Tooltip>
                </FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="서울 시내 중심가에 위치한 럭셔리 호텔입니다..."
                    className="min-h-[100px]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* 위치 */}
          <FormField
            control={control}
            name="main.location"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-center gap-2">
                  위치
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{FIELD_HELP_TEXT.main.location}</p>
                    </TooltipContent>
                  </Tooltip>
                </FormLabel>
                <FormControl>
                  <Input placeholder="서울특별시 중구 명동" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* 체크인/체크아웃 시간 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={control}
              name="main.checkInTime"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    체크인 시간
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{FIELD_HELP_TEXT.main.checkInTime}</p>
                      </TooltipContent>
                    </Tooltip>
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="15:00" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="main.checkOutTime"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    체크아웃 시간
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{FIELD_HELP_TEXT.main.checkOutTime}</p>
                      </TooltipContent>
                    </Tooltip>
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="11:00" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* 연락처 정보 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={control}
              name="main.phoneNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    전화번호
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{FIELD_HELP_TEXT.main.phoneNumber}</p>
                      </TooltipContent>
                    </Tooltip>
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="02-1234-5678" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="main.email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2">
                    이메일
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{FIELD_HELP_TEXT.main.email}</p>
                      </TooltipContent>
                    </Tooltip>
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="info@hotel.com" type="email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
}
