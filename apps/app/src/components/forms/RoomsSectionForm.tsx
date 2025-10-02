"use client";

import { Control, useFieldArray } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from "@myapp/ui/components/form";
import { Input } from "@myapp/ui/components/input";
import { Textarea } from "@myapp/ui/components/textarea";
import { Button } from "@myapp/ui/components/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@myapp/ui/components/card";
import { Bed, Plus, Trash2 } from "lucide-react";
import { type HotelContentFormData, FIELD_HELP_TEXT, getDefaultRoomItemData } from "@/lib/form-schema";

interface RoomsSectionFormProps {
  control: Control<HotelContentFormData>;
}

export function RoomsSectionForm({ control }: RoomsSectionFormProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "rooms",
  });

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bed className="w-5 h-5 text-primary" />
            <div>
              <CardTitle>객실 정보</CardTitle>
              <CardDescription>호텔에서 제공하는 객실 정보를 입력하세요</CardDescription>
            </div>
          </div>
          <Button type="button" variant="outline" onClick={() => append(getDefaultRoomItemData())}>
            <Plus className="w-4 h-4 mr-2" />
            객실 추가
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {fields.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
            <Bed className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium mb-2">객실 정보가 없습니다</p>
            <p className="text-sm mb-4">위 버튼을 클릭하여 객실을 추가하세요</p>
          </div>
        ) : (
          <div className="space-y-6">
            {fields.map((field, index) => (
              <Card key={field.id} className="border-2 border-primary/20">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">객실 {index + 1}</CardTitle>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => remove(index)}
                      disabled={fields.length === 1}
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    control={control}
                    name={`rooms.${index}.image`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>객실 이미지</FormLabel>
                        <FormControl>
                          <Input placeholder="https://example.com/room.jpg" {...field} />
                        </FormControl>
                        <FormDescription>{FIELD_HELP_TEXT.rooms.image}</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={control}
                    name={`rooms.${index}.title`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>객실 타이틀</FormLabel>
                        <FormControl>
                          <Input placeholder="디럭스 더블룸" {...field} />
                        </FormControl>
                        <FormDescription>{FIELD_HELP_TEXT.rooms.title}</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={control}
                    name={`rooms.${index}.description`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>객실 설명</FormLabel>
                        <FormControl>
                          <Textarea placeholder="넓고 편안한 객실입니다." rows={3} {...field} />
                        </FormControl>
                        <FormDescription>{FIELD_HELP_TEXT.rooms.description}</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={control}
                      name={`rooms.${index}.price`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>가격 (원)</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="150000" {...field} />
                          </FormControl>
                          <FormDescription>{FIELD_HELP_TEXT.rooms.price}</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={control}
                      name={`rooms.${index}.capacity`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>수용인원</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="2" {...field} />
                          </FormControl>
                          <FormDescription>{FIELD_HELP_TEXT.rooms.capacity}</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={control}
                      name={`rooms.${index}.bedType`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>침대 타입</FormLabel>
                          <FormControl>
                            <Input placeholder="더블베드" {...field} />
                          </FormControl>
                          <FormDescription>{FIELD_HELP_TEXT.rooms.bedType}</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={control}
                      name={`rooms.${index}.roomSize`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>객실 크기 (㎡)</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="30" {...field} />
                          </FormControl>
                          <FormDescription>{FIELD_HELP_TEXT.rooms.roomSize}</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
