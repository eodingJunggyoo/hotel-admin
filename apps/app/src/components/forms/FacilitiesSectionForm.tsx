"use client";

import { Control, useFieldArray } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from "@myapp/ui/components/form";
import { Input } from "@myapp/ui/components/input";
import { Textarea } from "@myapp/ui/components/textarea";
import { Button } from "@myapp/ui/components/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@myapp/ui/components/card";
import { Building, Plus, Trash2 } from "lucide-react";
import { type HotelContentFormData, FIELD_HELP_TEXT, getDefaultFacilityItemData } from "@/lib/form-schema";

interface FacilitiesSectionFormProps {
  control: Control<HotelContentFormData>;
}

export function FacilitiesSectionForm({ control }: FacilitiesSectionFormProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "facilities",
  });

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building className="w-5 h-5 text-primary" />
            <div>
              <CardTitle>편의 시설</CardTitle>
              <CardDescription>호텔에서 제공하는 편의 시설을 입력하세요</CardDescription>
            </div>
          </div>
          <Button type="button" variant="outline" onClick={() => append(getDefaultFacilityItemData())}>
            <Plus className="w-4 h-4 mr-2" />
            시설 추가
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {fields.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
            <Building className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium mb-2">편의 시설 정보가 없습니다</p>
            <p className="text-sm mb-4">위 버튼을 클릭하여 시설을 추가하세요</p>
          </div>
        ) : (
          <div className="space-y-6">
            {fields.map((field, index) => (
              <Card key={field.id} className="border-2 border-primary/20">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">시설 {index + 1}</CardTitle>
                    <Button type="button" variant="ghost" size="sm" onClick={() => remove(index)}>
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <FormField
                    control={control}
                    name={`facilities.${index}.image`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>시설 이미지</FormLabel>
                        <FormControl>
                          <Input placeholder="https://example.com/facility.jpg" {...field} />
                        </FormControl>
                        <FormDescription>{FIELD_HELP_TEXT.facilities.image}</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={control}
                    name={`facilities.${index}.name`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>시설 이름</FormLabel>
                        <FormControl>
                          <Input placeholder="실내 수영장" {...field} />
                        </FormControl>
                        <FormDescription>{FIELD_HELP_TEXT.facilities.name}</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={control}
                    name={`facilities.${index}.description`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>시설 설명</FormLabel>
                        <FormControl>
                          <Textarea placeholder="연중 이용 가능한 온수 수영장" rows={3} {...field} />
                        </FormControl>
                        <FormDescription>{FIELD_HELP_TEXT.facilities.description}</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
