"use client";

import { Control } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from "@myapp/ui/components/form";
import { Input } from "@myapp/ui/components/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@myapp/ui/components/card";
import { Image as ImageIcon } from "lucide-react";
import { type HotelContentFormData, FIELD_HELP_TEXT } from "@/lib/form-schema";

interface HeaderSectionFormProps {
  control: Control<HotelContentFormData>;
}

export function HeaderSectionForm({ control }: HeaderSectionFormProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <ImageIcon className="w-5 h-5 text-primary" />
          <CardTitle>헤더</CardTitle>
        </div>
        <CardDescription>호텔 웹사이트 헤더에 표시될 로고 이미지를 설정하세요</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <FormField
          control={control}
          name="header.logoImage"
          render={({ field }) => (
            <FormItem>
              <FormLabel>로고 이미지</FormLabel>
              <FormControl>
                <Input placeholder="https://example.com/logo.png" {...field} />
              </FormControl>
              <FormDescription>{FIELD_HELP_TEXT.header.logoImage}</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  );
}
