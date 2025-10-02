"use client";

import { useFieldArray, useFormContext, Control } from "react-hook-form";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@myapp/ui/components/form";
import { Input } from "@myapp/ui/components/input";
import { Textarea } from "@myapp/ui/components/textarea";
import { Button } from "@myapp/ui/components/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@myapp/ui/components/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@myapp/ui/components/tooltip";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@myapp/ui/components/accordion";
import { Badge } from "@myapp/ui/components/badge";
import { Plus, Trash2, HelpCircle, Bed, Copy } from "lucide-react";
import { FIELD_HELP_TEXT, getDefaultRoomData, type HotelContentFormData } from "@/lib/form-schema";

interface RoomsSectionFormProps {
  control?: Control<HotelContentFormData>;
}

export function RoomsSectionForm({ control: controlProp }: RoomsSectionFormProps) {
  // props로 받은 control이 있으면 사용하고, 없으면 useFormContext 사용
  const formContext = useFormContext<HotelContentFormData>();
  const control = controlProp || formContext?.control;
  const watch = formContext?.watch;

  // control이 없으면 에러 처리
  if (!control || !watch) {
    console.error(
      "RoomsSectionForm: No form control available. Make sure the component is wrapped in a Form provider."
    );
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
    fields: roomFields,
    append: appendRoom,
    remove: removeRoom,
  } = useFieldArray({
    control,
    name: "rooms",
  });

  const watchedRooms = watch("rooms");

  const duplicateRoom = (index: number) => {
    const roomToDuplicate = watchedRooms[index];
    if (roomToDuplicate) {
      appendRoom({
        ...roomToDuplicate,
        roomId: `${roomToDuplicate.roomId}_copy`,
        name: `${roomToDuplicate.name} (복사본)`,
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Bed className="w-5 h-5 text-primary" />
              객실 정보
            </CardTitle>
            <CardDescription>호텔의 객실 정보를 입력하세요.</CardDescription>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() => appendRoom(getDefaultRoomData())}
            className="flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            객실 추가
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {roomFields.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Bed className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium mb-2">등록된 객실이 없습니다</p>
            <p className="text-sm mb-4">객실 정보를 추가해주세요</p>
            <Button
              type="button"
              variant="outline"
              onClick={() => appendRoom(getDefaultRoomData())}
              className="flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />첫 번째 객실 추가
            </Button>
          </div>
        ) : (
          <Accordion type="single" collapsible className="space-y-4">
            {roomFields.map((field, roomIndex) => (
              <AccordionItem key={field.id} value={`room-${roomIndex}`} className="border rounded-lg">
                <AccordionTrigger className="px-4 py-3 hover:no-underline">
                  <div className="flex items-center gap-3 text-left">
                    <Badge variant="outline" className="text-xs">
                      객실 {roomIndex + 1}
                    </Badge>
                    <span className="font-medium">{watchedRooms[roomIndex]?.name || "새 객실"}</span>
                    {watchedRooms[roomIndex]?.roomId && (
                      <Badge variant="secondary" className="text-xs">
                        ID: {watchedRooms[roomIndex].roomId}
                      </Badge>
                    )}
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4">
                  <RoomForm
                    roomIndex={roomIndex}
                    onDuplicate={() => duplicateRoom(roomIndex)}
                    onRemove={() => removeRoom(roomIndex)}
                  />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </CardContent>
    </Card>
  );
}

interface RoomFormProps {
  roomIndex: number;
  onDuplicate: () => void;
  onRemove: () => void;
}

function RoomForm({ roomIndex, onDuplicate, onRemove }: RoomFormProps) {
  const { control } = useFormContext<HotelContentFormData>();

  const {
    fields: imageFields,
    append: appendImage,
    remove: removeImage,
  } = useFieldArray({
    control,
    name: `rooms.${roomIndex}.images`,
  });

  const {
    fields: amenityFields,
    append: appendAmenity,
    remove: removeAmenity,
  } = useFieldArray({
    control,
    name: `rooms.${roomIndex}.amenities`,
  });

  return (
    <div className="space-y-6">
      <TooltipProvider>
        {/* 액션 버튼 */}
        <div className="flex justify-end gap-2 mb-4">
          <Button type="button" variant="outline" size="sm" onClick={onDuplicate} className="flex items-center gap-2">
            <Copy className="w-4 h-4" />
            복사
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onRemove}
            className="text-destructive hover:text-destructive flex items-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            삭제
          </Button>
        </div>

        {/* 기본 정보 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={control}
            name={`rooms.${roomIndex}.roomId`}
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-center gap-2">
                  객실 ID <span className="text-destructive">*</span>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{FIELD_HELP_TEXT.rooms.roomId}</p>
                    </TooltipContent>
                  </Tooltip>
                </FormLabel>
                <FormControl>
                  <Input placeholder="DELUXE_001" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name={`rooms.${roomIndex}.name`}
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-center gap-2">
                  객실명 <span className="text-destructive">*</span>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{FIELD_HELP_TEXT.rooms.name}</p>
                    </TooltipContent>
                  </Tooltip>
                </FormLabel>
                <FormControl>
                  <Input placeholder="디럭스 더블룸" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* 객실 이미지 */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <FormLabel className="flex items-center gap-2">
              객실 이미지 <span className="text-destructive">*</span>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>{FIELD_HELP_TEXT.rooms.images}</p>
                </TooltipContent>
              </Tooltip>
            </FormLabel>
            <Button type="button" variant="outline" size="sm" onClick={() => appendImage("")} className="ml-auto">
              <Plus className="w-4 h-4 mr-1" />
              이미지 추가
            </Button>
          </div>
          <div className="space-y-3">
            {imageFields.map((field, index) => (
              <FormField
                key={field.id}
                control={control}
                name={`rooms.${roomIndex}.images.${index}`}
                render={({ field: inputField }) => (
                  <FormItem>
                    <div className="flex gap-2">
                      <FormControl>
                        <Input placeholder="https://example.com/room-image.jpg" {...inputField} className="flex-1" />
                      </FormControl>
                      {imageFields.length > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeImage(index)}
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

        {/* 어메니티 */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <FormLabel className="flex items-center gap-2">
              어메니티
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>{FIELD_HELP_TEXT.rooms.amenities}</p>
                </TooltipContent>
              </Tooltip>
            </FormLabel>
            <Button type="button" variant="outline" size="sm" onClick={() => appendAmenity("")} className="ml-auto">
              <Plus className="w-4 h-4 mr-1" />
              어메니티 추가
            </Button>
          </div>
          <div className="space-y-3">
            {amenityFields.map((field, index) => (
              <FormField
                key={field.id}
                control={control}
                name={`rooms.${roomIndex}.amenities.${index}`}
                render={({ field: inputField }) => (
                  <FormItem>
                    <div className="flex gap-2">
                      <FormControl>
                        <Input placeholder="에어컨" {...inputField} className="flex-1" />
                      </FormControl>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => removeAmenity(index)}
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

        {/* 가격 및 상세 정보 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FormField
            control={control}
            name={`rooms.${roomIndex}.price`}
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-center gap-2">
                  가격 (원) <span className="text-destructive">*</span>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{FIELD_HELP_TEXT.rooms.price}</p>
                    </TooltipContent>
                  </Tooltip>
                </FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder="150000"
                    {...field}
                    onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : "")}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name={`rooms.${roomIndex}.capacity`}
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-center gap-2">
                  수용 인원
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{FIELD_HELP_TEXT.rooms.capacity}</p>
                    </TooltipContent>
                  </Tooltip>
                </FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder="2"
                    {...field}
                    onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : "")}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name={`rooms.${roomIndex}.roomSize`}
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-center gap-2">
                  객실 크기 (㎡)
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{FIELD_HELP_TEXT.rooms.roomSize}</p>
                    </TooltipContent>
                  </Tooltip>
                </FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder="30"
                    {...field}
                    onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : "")}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* 침대 타입 */}
        <FormField
          control={control}
          name={`rooms.${roomIndex}.bedType`}
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-2">
                침대 타입
                <Tooltip>
                  <TooltipTrigger asChild>
                    <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{FIELD_HELP_TEXT.rooms.bedType}</p>
                  </TooltipContent>
                </Tooltip>
              </FormLabel>
              <FormControl>
                <Input placeholder="더블베드" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* 객실 설명 */}
        <FormField
          control={control}
          name={`rooms.${roomIndex}.description`}
          render={({ field }) => (
            <FormItem>
              <FormLabel className="flex items-center gap-2">
                객실 설명
                <Tooltip>
                  <TooltipTrigger asChild>
                    <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{FIELD_HELP_TEXT.rooms.description}</p>
                  </TooltipContent>
                </Tooltip>
              </FormLabel>
              <FormControl>
                <Textarea placeholder="넓고 편안한 디럭스 더블룸입니다..." className="min-h-[80px]" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </TooltipProvider>
    </div>
  );
}
