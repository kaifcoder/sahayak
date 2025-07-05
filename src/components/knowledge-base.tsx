"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { handleGetExplanation } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import type { GetExplanationOutput } from "@/ai/flows/instant-knowledge-base";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="animate-spin" /> : "Get Explanation"}
    </Button>
  );
}

export default function KnowledgeBase() {
  const { toast } = useToast();
  const [result, setResult] = useState<GetExplanationOutput | null>(null);

  const action = async (formData: FormData) => {
    setResult(null);
    const response = await handleGetExplanation(formData);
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
        <CardTitle>Instant Knowledge Base</CardTitle>
        <CardDescription>
          Get simple, accurate explanations for complex student questions, complete with easy-to-understand analogies.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={action} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="question">Student&apos;s Question</Label>
            <Textarea
              id="question"
              name="question"
              placeholder="e.g., Why is the sky blue?"
              required
              rows={3}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="language">Language</Label>
            <Select name="language" required defaultValue="English">
              <SelectTrigger id="language">
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="English">English</SelectItem>
                <SelectItem value="Marathi">Marathi</SelectItem>
                <SelectItem value="Hindi">Hindi</SelectItem>
                <SelectItem value="Bengali">Bengali</SelectItem>
                <SelectItem value="Tamil">Tamil</SelectItem>
                <SelectItem value="Telugu">Telugu</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <SubmitButton />
        </form>

        {result && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Explanation:</h3>
            <Card className="bg-muted">
              <CardContent className="p-4">
                <p className="whitespace-pre-wrap">{result.explanation}</p>
              </CardContent>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
