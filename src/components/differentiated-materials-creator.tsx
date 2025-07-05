"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { useFormStatus } from "react-dom";
import { Loader2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { handleCreateDifferentiatedMaterials } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import type { CreateDifferentiatedMaterialsOutput } from "@/ai/flows/create-differentiated-materials";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="animate-spin" /> : "Generate Materials"}
    </Button>
  );
}

const toBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
  });

export default function DifferentiatedMaterialsCreator() {
  const { toast } = useToast();
  const [result, setResult] = useState<CreateDifferentiatedMaterialsOutput | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFilePreview(URL.createObjectURL(file));
    }
  };

  const action = async (formData: FormData) => {
    setResult(null);
    const file = fileInputRef.current?.files?.[0];
    if (!file) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please upload a photo of the textbook page.",
      });
      return;
    }

    const photoDataUri = await toBase64(file);
    formData.append('photoDataUri', photoDataUri);
    
    const response = await handleCreateDifferentiatedMaterials(formData);
    if (response.error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: response.error,
      });
    } else {
      setResult(response.data ?? null);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Differentiated Material Creation</CardTitle>
        <CardDescription>
          Upload a photo of a textbook page to instantly generate worksheets tailored to different grade levels.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={action} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="photo">Textbook Page Photo</Label>
            <Input
              id="photo"
              name="photo"
              type="file"
              accept="image/*"
              required
              onChange={handleFileChange}
              ref={fileInputRef}
              className="hidden"
            />
            <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
              <Upload className="mr-2 h-4 w-4" />
              {filePreview ? "Change Photo" : "Upload Photo"}
            </Button>
            {filePreview && (
              <div className="mt-4 relative w-full max-w-sm h-64 border rounded-md overflow-hidden">
                <Image src={filePreview} alt="Textbook page preview" layout="fill" objectFit="contain" />
              </div>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="gradeLevels">Grade Levels</Label>
            <Input
              id="gradeLevels"
              name="gradeLevels"
              placeholder="e.g., 1, 3, 5"
              required
            />
          </div>
          <SubmitButton />
        </form>

        {result && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Generated Worksheets:</h3>
            <Accordion type="single" collapsible className="w-full">
              {result.worksheets.map((worksheet, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger>Grade Level: {worksheet.gradeLevel}</AccordionTrigger>
                  <AccordionContent>
                    <Card className="bg-muted">
                      <CardContent className="p-4">
                        <p className="whitespace-pre-wrap">{worksheet.worksheetContent}</p>
                      </CardContent>
                    </Card>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
