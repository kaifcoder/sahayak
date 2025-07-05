"use client";

import { useState } from "react";
import Image from "next/image";
import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { handleGenerateVisualAid } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import type { GenerateVisualAidOutput } from "@/ai/flows/visual-aid-design";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="animate-spin" /> : "Design Visual Aid"}
    </Button>
  );
}

export default function VisualAidDesigner() {
  const { toast } = useToast();
  const [result, setResult] = useState<GenerateVisualAidOutput | null>(null);

  const action = async (formData: FormData) => {
    setResult(null);
    const response = await handleGenerateVisualAid(formData);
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
        <CardTitle>Visual Aid Design</CardTitle>
        <CardDescription>
          Generate simple line drawings or charts from a description, perfect for replicating on a blackboard.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={action} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="description">Description of Visual Aid</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="e.g., A simple line drawing of the water cycle."
              required
              rows={4}
            />
          </div>
          <SubmitButton />
        </form>

        {result && result.visualAidDataUri && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Generated Visual Aid:</h3>
            <Card className="bg-muted overflow-hidden">
              <CardContent className="p-4 flex justify-center items-center">
                <Image
                  src={result.visualAidDataUri}
                  alt="Generated visual aid"
                  width={400}
                  height={400}
                  className="rounded-md object-contain"
                />
              </CardContent>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
