"use client";

import { Control } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from "@myapp/ui/components/form";
import { Input } from "@myapp/ui/components/input";
import { Textarea } from "@myapp/ui/components/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@myapp/ui/components/card";
import { ImageIcon } from "lucide-react";
import { type HotelContentFormData, FIELD_HELP_TEXT } from "@/lib/form-schema";

interface BannerSectionFormProps {
  control: Control<HotelContentFormData>;
}

export function BannerSectionForm({ control }: BannerSectionFormProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <ImageIcon className="w-5 h-5 text-primary" />
          <CardTitle>메인 배너</CardTitle>
        </div>
        <CardDescription>호텔 웹사이트의 메인 배너 영역을 설정하세요</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <FormField
          control={control}
          name="banner.image"
          render={({ field }) => (
            <FormItem>
              <FormLabel>배너 이미지</FormLabel>
              <FormControl>
                <Input placeholder="https://example.com/banner.jpg" {...field} />
              </FormControl>
              <FormDescription>{FIELD_HELP_TEXT.banner.image}</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="banner.title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>배너 타이틀</FormLabel>
              <FormControl>
                <Input placeholder="럭셔리한 휴식을 경험하세요" {...field} />
              </FormControl>
              <FormDescription>{FIELD_HELP_TEXT.banner.title}</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="banner.subtitle"
          render={({ field }) => (
            <FormItem>
              <FormLabel>배너 소개글</FormLabel>
              <FormControl>
                <Textarea placeholder="서울 중심에서 누리는 최상의 편안함" rows={3} {...field} />
              </FormControl>
              <FormDescription>{FIELD_HELP_TEXT.banner.subtitle}</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  );
}
