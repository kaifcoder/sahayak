"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { handleGenerateLocalContent } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import type { GenerateLocalContentOutput } from "@/ai/flows/generate-local-content";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="animate-spin" /> : "Generate Content"}
    </Button>
  );
}

export default function LocalContentGenerator() {
  const { toast } = useToast();
  const [result, setResult] = useState<GenerateLocalContentOutput | null>(null);

  const action = async (formData: FormData) => {
    setResult(null);
    const response = await handleGenerateLocalContent(formData);
    if (response.error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: response.error.toString(),
      });
    } else {
      setResult(response.data ?? null);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Local Content Generation</CardTitle>
        <CardDescription>
          Create a story, poem, or lesson in a local language. For example, &quot;Create a story in Marathi about farmers to explain different soil types.&quot;
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={action} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="prompt">Prompt</Label>
            <Textarea
              id="prompt"
              name="prompt"
              placeholder="Enter your request here..."
              required
              rows={4}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="language">Language</Label>
            <Select name="language" required defaultValue="Marathi">
              <SelectTrigger id="language">
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Marathi">Marathi</SelectItem>
                <SelectItem value="Hindi">Hindi</SelectItem>
                <SelectItem value="Bengali">Bengali</SelectItem>
                <SelectItem value="Tamil">Tamil</SelectItem>
                <SelectItem value="Telugu">Telugu</SelectItem>
                <SelectItem value="English">English</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <SubmitButton />
        </form>

        {result && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Generated Content:</h3>
            <Card className="bg-muted">
              <CardContent className="p-4">
                <p className="whitespace-pre-wrap">{result.content}</p>
              </CardContent>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
